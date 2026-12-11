"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useI18nConstants } from "@/hooks/useT";
import { avatarIndexToStorage, avatarStorageToWsName } from "@/lib/chat-preference-helpers";
import { shouldShowChatLanding, hasChatHistory } from "@/lib/chat-landing-activity";
import type { ChatStyleFormat } from "@/lib/constants/chat-preferences";
import {
  CHAT_DEFAULTS,
  CHAT_FREE_MESSAGE_LIMIT,
  CHAT_SCREEN,
  CHAT_WS_CONNECT_TIMEOUT_MS,
  CHAT_WS_FATAL_PROFILE_CLOSE_CODES,
} from "@/lib/constants/chat-screen";
import { historyToChatMessages, newChatMessageId, userInitialsFromProfile } from "@/lib/chat-helpers";
import { isAstrologerHomeSession } from "@/lib/utils";
import {
  fetchChatHistory,
  fetchChatPreference,
} from "@/lib/services/chat";
import {
  describeChatWebSocketEndpoint,
  logChatWebSocketMisconfiguration,
} from "@/lib/chat-websocket-url";
import { isChatWebSocketEnvMisconfigured } from "@/lib/env";
import { ChatWebSocketClient } from "@/lib/services/chat-websocket-client";
import { fetchProfile } from "@/lib/services/profile";
import { fetchProfileSettings } from "@/lib/services/settings-profile";
import { useChatStream } from "@/hooks/useChatStream";
import type { ChatHistoryRecord, ChatMessage, ChatViewMode } from "@/types/chat";

type UseChatOptions = {
  enabled: boolean;
  styleFormat: ChatStyleFormat;
  avatarIndex: number;
};

export function useChat({ enabled, styleFormat, avatarIndex }: UseChatOptions) {
  const CS = useI18nConstants(CHAT_SCREEN);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [relatedQueries, setRelatedQueries] = useState<string[]>([]);
  const [relatedLoading, setRelatedLoading] = useState(false);
  const [showTyping, setShowTyping] = useState(false);
  const [enableInput, setEnableInput] = useState(true);
  const [showBanner, setShowBanner] = useState(true);
  const [userInitials, setUserInitials] = useState("AP");
  const [isPrime, setIsPrime] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  const [maintainHistory, setMaintainHistory] = useState(false);
  const [planStatus, setPlanStatus] = useState("");
  const [chatLanguage, setChatLanguage] = useState<string>(CHAT_DEFAULTS.language);
  const [sessionReady, setSessionReady] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [chatUnavailableReason, setChatUnavailableReason] = useState<string | null>(null);
  const [chatStatusSuppressed, setChatStatusSuppressed] = useState(false);
  const [viewMode, setViewMode] = useState<ChatViewMode>("landing");
  const [chatHistoryRecords, setChatHistoryRecords] = useState<ChatHistoryRecord[]>([]);

  const clientRef = useRef<ChatWebSocketClient | null>(null);
  const wsEverConnectedRef = useRef(false);
  const messagesRef = useRef<ChatMessage[]>([]);
  const historyRecordsRef = useRef<ChatHistoryRecord[]>([]);
  const awaitingResponseRef = useRef(false);
  messagesRef.current = messages;
  const outboundPrefsRef = useRef<{ format: string; avator: string }>({
    format: CHAT_DEFAULTS.format,
    avator: CHAT_DEFAULTS.avatar,
  });
  const messageModeRef = useRef<string>(CHAT_DEFAULTS.messageMode);
  const canSendMore = isPrime || messageCount < CHAT_FREE_MESSAGE_LIMIT;

  outboundPrefsRef.current = {
    format: styleFormat,
    avator: avatarStorageToWsName(avatarIndexToStorage(avatarIndex)),
  };

  const stream = useChatStream(
    setMessages,
    {
      setShowTyping,
      setEnableInput,
      setIsStreaming: () => {},
      setRelatedQueries,
      setRelatedLoading,
      setToast,
    },
    chatLanguage,
    outboundPrefsRef,
    messagesRef,
    messageModeRef
  );

  const streamRef = useRef(stream);
  streamRef.current = stream;

  const resetComposerAfterSendFailure = useCallback(() => {
    awaitingResponseRef.current = false;
    setShowTyping(false);
    setEnableInput(true);
    streamRef.current.markLastUserFailed();
  }, []);

  const transmitQuery = useCallback(
    async (trimmed: string, options?: { appendUser?: boolean }): Promise<boolean> => {
      const client = clientRef.current;
      if (!client) {
        setToast(CS.wsConnectError);
        return false;
      }

      const api = streamRef.current;
      api.resetStreamRefs();
      setShowBanner(false);
      setRelatedQueries([]);
      setShowTyping(true);
      setEnableInput(false);
      awaitingResponseRef.current = true;

      if (options?.appendUser !== false) {
        setMessages((prev) => [
          ...prev,
          { id: newChatMessageId(), role: "user", text: trimmed, status: "pending" },
        ]);
      }

      try {
        await client.send(JSON.stringify(api.buildPayload(trimmed)));
        api.startResponseTimeout();
        return true;
      } catch {
        resetComposerAfterSendFailure();
        setToast(CS.wsConnectError);
        return false;
      }
    },
    [CS.wsConnectError, resetComposerAfterSendFailure]
  );

  const sendQuery = useCallback(
    async (queryText: string) => {
      const trimmed = queryText.trim();
      if (!trimmed) {
        setToast(CS.emptyInput);
        return;
      }
      if (!canSendMore) {
        setToast(CS.subscribeLimit);
        return;
      }
      if (!clientRef.current?.connected && !wsConnected) {
        setToast(CS.wsConnectError);
        return;
      }
      setViewMode("conversation");
      setShowBanner(false);
      const sent = await transmitQuery(trimmed);
      if (!sent) return;
      setInput("");
      messageModeRef.current = CHAT_DEFAULTS.messageMode;
      if (!isPrime) setMessageCount((c) => c + 1);
    },
    [
      CS.emptyInput,
      CS.subscribeLimit,
      CS.wsConnectError,
      canSendMore,
      isPrime,
      transmitQuery,
      wsConnected,
    ]
  );

  const retryMessage = useCallback(
    (messageId: string) => {
      const target = messages.find((m) => m.id === messageId && m.role === "user");
      if (!target || target.role !== "user") return;
      setMessages((prev) =>
        prev.map((m) => (m.id === messageId && m.role === "user" ? { ...m, status: "pending" } : m))
      );
      void transmitQuery(target.text, { appendUser: false });
    },
    [messages, transmitQuery]
  );

  const sendPredefinedQuestion = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      let history = historyRecordsRef.current;
      if (!history.length) {
        history = await fetchChatHistory();
        historyRecordsRef.current = history;
        setChatHistoryRecords(history);
      }

      if (history.length > 0) {
        setMessages(historyToChatMessages(history));
        setShowBanner(false);
      } else {
        setMessages([]);
      }
      setViewMode("conversation");
      await sendQuery(trimmed);
    },
    [sendQuery]
  );

  const openPreviousChat = useCallback(async () => {
    let history = historyRecordsRef.current;
    if (!history.length) {
      history = await fetchChatHistory();
      historyRecordsRef.current = history;
      setChatHistoryRecords(history);
    }
    if (!history.length) return;
    setMessages(historyToChatMessages(history));
    setShowBanner(false);
    setViewMode("conversation");
  }, []);

  const returnToLanding = useCallback(() => {
    setViewMode("landing");
    setShowBanner(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const client = new ChatWebSocketClient();
    clientRef.current = client;

    async function connectSocket() {
      await new Promise<void>((resolve, reject) => {
        let settled = false;
        const settle = (fn: () => void) => {
          if (settled || cancelled) return;
          settled = true;
          fn();
        };

        const timeoutId = window.setTimeout(() => {
          settle(() => {
            logChatWebSocketMisconfiguration();
            console.error(
              "[chat] Timed out connecting to",
              describeChatWebSocketEndpoint()
            );
            reject(new Error("WebSocket connect timeout"));
          });
        }, CHAT_WS_CONNECT_TIMEOUT_MS);

        const handlers = {
          onTextChunk: (chunk: string) => streamRef.current.onTextChunk(chunk),
          onAudioBase64: (audio: string) => streamRef.current.onAudioBase64(audio),
          onStreamEnd: () => {
            awaitingResponseRef.current = false;
            void streamRef.current.onStreamEnd();
          },
          onOpen: () => {
            if (!cancelled) {
              wsEverConnectedRef.current = true;
              setWsConnected(true);
            }
            window.clearTimeout(timeoutId);
            settle(resolve);
          },
          onClose: (event: CloseEvent) => {
            if (!cancelled) {
              setWsConnected(false);
              const isFatalProfile = CHAT_WS_FATAL_PROFILE_CLOSE_CODES.includes(
                event.code as (typeof CHAT_WS_FATAL_PROFILE_CLOSE_CODES)[number]
              );
              if (isFatalProfile) {
                setChatUnavailableReason(CS.wsProfileIncomplete);
                client.disconnect();
                return;
              }
              const stillStreaming = streamRef.current.isStreamingActive();
              if (
                wsEverConnectedRef.current &&
                awaitingResponseRef.current &&
                !stillStreaming &&
                event.code !== 1008 &&
                event.code !== 4003
              ) {
                resetComposerAfterSendFailure();
                setToast(CS.wsConnectError);
              }
            }
          },
          onError: () => {
            if (
              wsEverConnectedRef.current &&
              !streamRef.current.isStreamingActive()
            ) {
              resetComposerAfterSendFailure();
              setToast(CS.wsConnectError);
            }
          },
        };

        void client.connect(handlers);
      });
    }

    async function boot() {
      try {
        const [profile, pref, history, settings] = await Promise.all([
          fetchProfile(),
          fetchChatPreference(),
          fetchChatHistory(),
          fetchProfileSettings(),
        ]);
        if (cancelled) return;

        setUserInitials(
          userInitialsFromProfile(profile.firstName, profile.lastName, profile.name)
        );
        setChatLanguage(profile.chatLanguages?.toLowerCase() || CHAT_DEFAULTS.language);
        // Gate chat by active-chip Premium (profile settings), not primary maintain_history.
        const status = (settings.subscription?.planStatus ?? "").trim().toLowerCase();
        setIsPrime(Boolean(settings.isPremium && status !== "expired"));
        setMessageCount(pref.chatCountLast7Days);
        setMaintainHistory(pref.maintainHistory);
        setPlanStatus(settings.subscription?.planStatus ?? "");
        historyRecordsRef.current = history;
        setChatHistoryRecords(history);

        if (shouldShowChatLanding(history)) {
          setViewMode("landing");
          setShowBanner(true);
        } else if (history.length > 0) {
          setMessages(historyToChatMessages(history));
          setViewMode("conversation");
          setShowBanner(false);
        } else {
          setViewMode("landing");
        }
        setSessionReady(true);

        const profileIncomplete = !profile.dateOfBirth?.trim();
        const isAstrologer = isAstrologerHomeSession(profile);
        if (isAstrologer) {
          setChatStatusSuppressed(true);
          return;
        }
        if (profileIncomplete) {
          setChatUnavailableReason(CS.wsProfileIncomplete);
          return;
        }

        try {
          await connectSocket();
        } catch {
          if (!cancelled) {
            if (isChatWebSocketEnvMisconfigured()) {
              logChatWebSocketMisconfiguration();
              setChatUnavailableReason(CS.wsEnvMisconfigured);
            }
            setToast(CS.wsConnectError);
          }
        }
      } catch {
        if (!cancelled) {
          setToast(CS.bootError);
          setSessionReady(true);
        }
      }
    }

    void boot();
    return () => {
      cancelled = true;
      wsEverConnectedRef.current = false;
      setWsConnected(false);
      client.disconnect();
    };
  }, [CS.bootError, CS.wsConnectError, CS.wsEnvMisconfigured, enabled, resetComposerAfterSendFailure]);

  const subscribeMessage =
    planStatus.trim().toLowerCase() === "expired"
      ? CS.subscribeExpired
      : CS.subscribeLimit;

  return {
    messages,
    input,
    setInput,
    relatedQueries,
    relatedLoading,
    showTyping,
    enableInput: enableInput && sessionReady && wsConnected,
    showBanner,
    userInitials,
    canSendMore,
    isPrime,
    messageCount,
    maintainHistory,
    subscribeMessage,
    planStatus,
    sessionReady,
    wsConnected,
    chatUnavailableReason,
    chatStatusSuppressed,
    viewMode,
    hasPreviousChat: hasChatHistory(chatHistoryRecords),
    chatHistoryRecords,
    toast,
    clearToast: () => setToast(null),
    showToast: (message: string) => setToast(message),
    sendQuery,
    sendPredefinedQuestion,
    openPreviousChat,
    returnToLanding,
    retryMessage,
    chatLanguage,
    setVoiceMessageMode: () => {
      messageModeRef.current = "audio";
    },
    noteVoiceHybridMode: () => {
      if (messageModeRef.current === "audio") {
        messageModeRef.current = "hybrid";
      }
    },
  };
}
