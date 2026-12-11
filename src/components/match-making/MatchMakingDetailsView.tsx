"use client";

import { useI18nConstants } from "@/hooks/useT";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoadingOverlay } from "@/components/common/LoadingOverlay";
import { MatchMakingDetailsLayout } from "@/components/match-making/MatchMakingDetailsLayout";
import { MatchMakingShell } from "@/components/match-making/MatchMakingShell";
import { buttonVariants } from "@/components/ui/button";
import { MATCH_MAKING_SCREEN } from "@/lib/constants/match-making-screen";
import { PAGE_SHELL, ROUTES } from "@/lib/constants";
import { LoginPromptButton } from "@/components/common/LoginPromptButton";
import { cn } from "@/lib/utils";
import { DOWNLOAD_FILENAMES } from "@/lib/constants/downloads";
import { downloadMatchMakingPdf } from "@/lib/services/match-making";
import { http } from "@/lib/services/http";
import { API_ENDPOINTS } from "@/lib/constants/api";
import { parseCompatibilityGet } from "@/lib/prediction-api-parse";
import { useActiveCustomerId } from "@/hooks/useActiveCustomerId";
import { useHydratedLoggedIn } from "@/hooks/useHydratedLoggedIn";
import type { MatchMakingExisting } from "@/types/match-making";

export function MatchMakingDetailsView() {
  const MM = useI18nConstants(MATCH_MAKING_SCREEN);
  const router = useRouter();
  const { ready: authReady, loggedIn } = useHydratedLoggedIn();
  const activeCustomerId = useActiveCustomerId();
  const [existing, setExisting] = useState<MatchMakingExisting | null>(null);
  const [loading, setLoading] = useState(true);
  const [pdfBusy, setPdfBusy] = useState(false);

  useEffect(() => {
    if (!authReady) return;
    if (!loggedIn) {
      setExisting(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setExisting(null);
    http
      .get(API_ENDPOINTS.matchMakingCompatibility)
      .then(({ data }) => {
        if (cancelled) return;
        const { existing: ex } = parseCompatibilityGet(data);
        setExisting(ex && ex.matchMakingId ? ex : null);
      })
      .catch(() => {
        if (!cancelled) setExisting(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, loggedIn, activeCustomerId]);

  function handleDownloadPdf() {
    if (!existing?.matchMakingId) return;
    const boy = existing.boyName?.trim() || "Partner1";
    const girl = existing.girlName?.trim() || "Partner2";
    const filename = `${boy} & ${girl}_${DOWNLOAD_FILENAMES.matchMakingPdf}`;
    setPdfBusy(true);
    void downloadMatchMakingPdf(existing.matchMakingId, filename).finally(() =>
      setPdfBusy(false)
    );
  }

  if (!authReady || (loggedIn && loading && !existing)) {
    return (
      <div className={cn(PAGE_SHELL.column, PAGE_SHELL.root, PAGE_SHELL.flutterFullBleed)}>
        <MatchMakingShell className="min-h-dvh">
          <LoadingOverlay open />
        </MatchMakingShell>
      </div>
    );
  }

  if (!loggedIn) {
    return (
      <div className={cn(PAGE_SHELL.column, PAGE_SHELL.root, PAGE_SHELL.flutterFullBleed)}>
        <MatchMakingShell className="flex min-h-dvh flex-col items-center justify-center px-5">
          <p className="text-center font-semibold text-white">{MM.loginTitle}</p>
          <LoginPromptButton
            returnPath={ROUTES.matchmakingDetails}
            redirectHomeOnClose
            className={cn(buttonVariants(), "mt-6 inline-flex rounded-full")}
          >
            {MM.loginCta}
          </LoginPromptButton>
        </MatchMakingShell>
      </div>
    );
  }

  if (!existing && !loading) {
    return (
      <MatchMakingShell className="flex min-h-dvh flex-col items-center justify-center px-5 text-center text-white">
        <p className="text-sm">{MM.noMatchYet}</p>
        <Link
          href={ROUTES.matchmaking}
          className={cn(buttonVariants(), "mt-4 inline-flex rounded-full")}
        >
          {MM.newMatchCta}
        </Link>
      </MatchMakingShell>
    );
  }

  return (
    <div className={cn(PAGE_SHELL.flutterFullBleed)}>
      {existing ? (
        <MatchMakingDetailsLayout
          data={existing}
          onBackClick={() => router.back()}
          onRegenerate={() => router.push(ROUTES.matchmaking)}
          onExpertConnect={() => router.push(ROUTES.consultation)}
          onDownloadPdf={handleDownloadPdf}
          pdfBusy={pdfBusy}
        />
      ) : (
        <MatchMakingShell className="min-h-dvh">{null}</MatchMakingShell>
      )}
      <LoadingOverlay open={loading} />
    </div>
  );
}
