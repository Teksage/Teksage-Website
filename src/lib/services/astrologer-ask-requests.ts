import { http } from "@/lib/services/http";
import { API_ENDPOINTS } from "@/lib/constants/api";
import { ASK_VOICE_UPLOAD } from "@/lib/constants/ask-voice-upload";
import type { AskAstrologerRequest } from "@/types/ask-astrologer";
import type { AskVoiceUploadUrlResponse } from "@/types/ask-voice-upload";

export async function fetchAstrologerAskRequests(): Promise<AskAstrologerRequest[]> {
  const res = await http.get(API_ENDPOINTS.astrologerAskRequests);
  return (res.data as { requests: AskAstrologerRequest[] }).requests ?? [];
}

export async function fetchAstrologerAskRequestDetail(
  requestId: number | string
): Promise<AskAstrologerRequest> {
  const res = await http.get<AskAstrologerRequest>(
    `${API_ENDPOINTS.astrologerAskRequests}/${requestId}`
  );
  return res.data;
}

async function uploadAskVoiceViaPresign(
  requestId: number,
  voiceFile: File
): Promise<string> {
  if (voiceFile.size > ASK_VOICE_UPLOAD.maxBytes) {
    throw new Error(ASK_VOICE_UPLOAD.tooLargeError);
  }

  const contentType =
    voiceFile.type?.trim() || ASK_VOICE_UPLOAD.fallbackContentType;
  const filename =
    voiceFile.name?.trim() ||
    `${ASK_VOICE_UPLOAD.fallbackFilename}.${contentType.includes("mp4") ? "m4a" : "webm"}`;

  const { data } = await http.post<AskVoiceUploadUrlResponse>(
    `${API_ENDPOINTS.astrologerAskAnswerVoiceUploadUrl}/${requestId}/answer-voice-upload-url`,
    { filename, content_type: contentType }
  );

  const putRes = await fetch(data.upload_url, {
    method: "PUT",
    headers: { "Content-Type": data.content_type },
    body: voiceFile,
  });
  if (!putRes.ok) {
    throw new Error(ASK_VOICE_UPLOAD.uploadFailedError);
  }
  return data.public_url;
}

export async function submitAskAnswer(
  requestId: number,
  answerText: string | null,
  voiceFile: File | null,
  voiceDurationSec?: number | null
): Promise<void> {
  if (!voiceFile) {
    throw new Error("Voice file required");
  }

  const publicUrl = await uploadAskVoiceViaPresign(requestId, voiceFile);

  const form = new FormData();
  if (answerText?.trim()) form.append("answer_text", answerText.trim());
  form.append("voice_url", publicUrl);
  if (voiceDurationSec != null && voiceDurationSec > 0) {
    form.append("voice_duration_sec", String(Math.round(voiceDurationSec)));
  }
  // Let the browser set multipart boundary — do not force Content-Type.
  await http.put(
    `${API_ENDPOINTS.astrologerAskRequests}/${requestId}/answer`,
    form
  );
}
