"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { LoadingOverlay } from "@/components/common/LoadingOverlay";

type AppLoaderContextValue = {
  show: (message?: string) => void;
  hide: () => void;
  /** True while the global overlay is open — pages should skip local loaders. */
  isVisible: boolean;
};

const AppLoaderContext = createContext<AppLoaderContextValue | null>(null);

/** Mirrors Flutter `CustomLoader.show` / `CustomLoader.hide`. */
export function AppLoaderProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState<string | undefined>();
  const depthRef = useRef(0);

  const show = useCallback((nextMessage?: string) => {
    depthRef.current += 1;
    if (nextMessage?.trim()) setMessage(nextMessage.trim());
    setVisible(true);
  }, []);

  const hide = useCallback(() => {
    depthRef.current = Math.max(0, depthRef.current - 1);
    if (depthRef.current === 0) {
      setVisible(false);
      setMessage(undefined);
    }
  }, []);

  const value = useMemo(
    () => ({ show, hide, isVisible: visible }),
    [hide, show, visible]
  );

  return (
    <AppLoaderContext.Provider value={value}>
      {children}
      <LoadingOverlay open={visible} message={message} />
    </AppLoaderContext.Provider>
  );
}

export function useAppLoader(): AppLoaderContextValue {
  const ctx = useContext(AppLoaderContext);
  if (!ctx) {
    throw new Error("useAppLoader must be used within AppLoaderProvider");
  }
  return ctx;
}
