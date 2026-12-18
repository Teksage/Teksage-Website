"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useI18nConstants } from "@/hooks/useT";
import { REFER_EARN_COPY } from "@/lib/constants/refer-earn";
import {
  showErrorAppSnackBar,
  showSuccessAppSnackBar,
} from "@/lib/app-snackbar";
import {
  fetchReferralMe,
  type ReferralCoupon,
  type ReferralFriend,
  type ReferralMe,
} from "@/lib/services/referral";
import { cn } from "@/lib/utils";
import { TYPO } from "@/lib/constants/typography";

const card =
  "rounded-3xl border border-black/[0.06] bg-white p-5 shadow-[0_2px_12px_rgb(15_23_42_/_0.05)] sm:p-6";

function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (out, [key, value]) => out.replaceAll(`{${key}}`, String(value)),
    template
  );
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso.endsWith("Z") || iso.includes("+") ? iso : `${iso}Z`);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

/* ---------- small inline icons (no icon library in this project) ---------- */
function Icon({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-5", className)}
      aria-hidden
    >
      {children}
    </svg>
  );
}
const CopyIcon = (p: { className?: string }) => (
  <Icon {...p}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
  </Icon>
);
const CheckIcon = (p: { className?: string }) => (
  <Icon {...p}>
    <path d="m5 12 4.5 4.5L19 7" />
  </Icon>
);
const ShareIcon = (p: { className?: string }) => (
  <Icon {...p}>
    <circle cx="18" cy="5" r="2.5" />
    <circle cx="6" cy="12" r="2.5" />
    <circle cx="18" cy="19" r="2.5" />
    <path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" />
  </Icon>
);
const LinkIcon = (p: { className?: string }) => (
  <Icon {...p}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </Icon>
);
const UserPlusIcon = (p: { className?: string }) => (
  <Icon {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6" />
  </Icon>
);
const GiftIcon = (p: { className?: string }) => (
  <Icon {...p}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M5 12v8h14v-8M12 8v12M12 8S10.5 3.5 8 4.5 9 8 12 8Zm0 0s1.5-4.5 4-3.5S15 8 12 8Z" />
  </Icon>
);
const TicketIcon = (p: { className?: string }) => (
  <Icon {...p}>
    <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4Z" />
    <path d="M13 6v12" strokeDasharray="2 2" />
  </Icon>
);

/* ---------------------------------------------------------------------------- */

const CalendarIcon = (p: { className?: string }) => (
  <Icon {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </Icon>
);

function RewardTicket({
  coupon,
  copy,
}: {
  coupon: ReferralCoupon;
  copy: typeof REFER_EARN_COPY;
}) {
  const isReward = coupon.kind === "reward";
  const past = coupon.state != null;
  const cap = Math.round(coupon.capInr ?? 0);
  const big = isReward ? `${Math.round(coupon.percentage)}%` : `₹${cap}`;
  const notch =
    "absolute left-[calc(5.25rem-0.5rem)] size-4 rounded-full border border-[var(--color-brand-primary)]/20 bg-white";
  return (
    <li
      className={cn(
        "relative overflow-hidden rounded-2xl border",
        past
          ? "border-black/10 bg-black/[0.02]"
          : "border-[var(--color-brand-primary)]/20 bg-gradient-to-r from-[var(--color-brand-primary)]/[0.06] via-white to-white shadow-[0_4px_14px_rgb(16_177_0_/_0.08)]"
      )}
    >
      <div className="flex items-stretch">
        <div
          className={cn(
            "flex w-[5.25rem] shrink-0 flex-col items-center justify-center px-2 py-5 text-white",
            past ? "bg-[#9CA3AF]" : "bg-gradient-to-b from-[#10B100] to-[#0A7A00]"
          )}
        >
          <span
            className={cn(
              "text-[1.75rem] font-extrabold leading-none tracking-tight",
              past && "line-through decoration-2"
            )}
          >
            {big}
          </span>
          <span className="mt-1.5 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold tracking-widest">
            {past
              ? coupon.state === "used"
                ? copy.stateUsed
                : copy.stateExpired
              : copy.off}
          </span>
        </div>
        <div
          className={cn(
            "min-w-0 flex-1 border-l-2 border-dashed px-4 py-3.5",
            past ? "border-black/15" : "border-[var(--color-brand-primary)]/25"
          )}
        >
          <p
            className={cn(
              TYPO.caption,
              "uppercase tracking-wide",
              past ? "text-black/45" : "text-[var(--color-brand-primary)]"
            )}
          >
            {isReward ? copy.rewardConsultTitle : copy.rewardWelcomeTitle}
          </p>
          <p
            className={cn(
              "mt-1 text-[15px] font-bold leading-snug",
              past ? "text-black/55" : "text-[var(--color-brand-black)]"
            )}
          >
            {isReward
              ? fill(copy.rewardConsult, { pct: Math.round(coupon.percentage), cap })
              : fill(copy.rewardWelcome, { cap })}
          </p>
          {coupon.friendName ? (
            <p className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full bg-black/[0.04] py-0.5 pl-0.5 pr-2.5">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-[10px] font-bold text-white">
                {coupon.friendName.charAt(0).toUpperCase()}
              </span>
              <span className="truncate text-[13px] font-semibold text-black/75">
                {fill(isReward ? copy.rewardFrom : copy.invitedBy, {
                  name: coupon.friendName,
                })}
              </span>
            </p>
          ) : null}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-dashed border-black/10 pt-2.5 text-xs font-semibold">
            {past ? (
              <span className="inline-flex items-center gap-1 text-black/60">
                {coupon.state === "used" ? (
                  <CheckIcon className="size-3.5" />
                ) : (
                  <CalendarIcon className="size-3.5" />
                )}
                {coupon.state === "used"
                  ? coupon.usedAt
                    ? fill(copy.usedOn, { date: formatDate(coupon.usedAt) })
                    : copy.usedReward
                  : fill(copy.expiredOn, { date: formatDate(coupon.endDate) })}
              </span>
            ) : (
              <>
                <span className="inline-flex items-center gap-1 text-black/60">
                  <CalendarIcon className="size-3.5" />
                  {fill(copy.validTill, { date: formatDate(coupon.endDate) })}
                </span>
                <span className="inline-flex items-center gap-1 text-[#0A7A00]">
                  <CheckIcon className="size-3.5" />
                  {copy.autoAppliedShort}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
      {past ? null : (
        <>
          <span className={cn(notch, "-top-2")} aria-hidden />
          <span className={cn(notch, "-bottom-2")} aria-hidden />
        </>
      )}
    </li>
  );
}

const FRIEND_STATUS_STYLE: Record<ReferralFriend["status"], string> = {
  rewarded: "bg-[var(--color-brand-primary)]/12 text-[#0A7A00]",
  used: "bg-black/[0.06] text-black/70",
  pending: "bg-amber-100 text-amber-800",
};

function FriendRow({
  friend,
  copy,
}: {
  friend: ReferralFriend;
  copy: typeof REFER_EARN_COPY;
}) {
  const label =
    friend.status === "used"
      ? copy.statusUsed
      : friend.status === "pending"
        ? copy.statusPending
        : copy.statusRewarded;
  const joined = formatDate(friend.joinedAt);
  return (
    <li className="flex items-center gap-3 py-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary)]/12 text-sm font-bold text-[#0A7A00]">
        {friend.name.charAt(0).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn(TYPO.chatCardText, "truncate text-[var(--color-brand-black)]")}>
          {friend.name}
        </p>
        {joined ? (
          <p className={cn(TYPO.captionMedium, "text-black/65")}>{fill(copy.joinedOn, { date: joined })}</p>
        ) : null}
      </div>
      <span
        className={cn(
          "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
          FRIEND_STATUS_STYLE[friend.status]
        )}
      >
        {label}
      </span>
    </li>
  );
}

export function SettingsReferEarnView() {
  const copy = useI18nConstants(REFER_EARN_COPY);
  const [data, setData] = useState<ReferralMe | null>(null);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchReferralMe()
      .then((res) => {
        if (!cancelled) setData(res);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (failed) {
    return <div className={cn(card, TYPO.chatBubble, "text-black/70")}>{copy.loadFailed}</div>;
  }
  if (!data) {
    return (
      <div className="flex flex-col gap-5">
        <div className="h-64 animate-pulse rounded-3xl bg-[var(--color-brand-primary)]/10" />
        <div className="h-40 animate-pulse rounded-3xl bg-black/[0.04]" />
      </div>
    );
  }

  const { rules } = data;
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${data.sharePath}`
      : data.sharePath;
  const shareText = fill(copy.shareText, { code: data.code });

  async function copyText(text: string, toast?: string) {
    try {
      await navigator.clipboard.writeText(text);
      if (toast) showSuccessAppSnackBar(toast);
      return true;
    } catch {
      showErrorAppSnackBar(copy.loadFailed);
      return false;
    }
  }

  async function copyCode() {
    if (await copyText(data!.code)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  async function shareLink() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ text: shareText, url: shareUrl });
        return;
      } catch {
        // dismissed / unsupported — fall back to copying
      }
    }
    await copyText(`${shareText} ${shareUrl}`, copy.linkCopied);
  }

  const steps = [
    { icon: ShareIcon, title: copy.stepShareTitle, body: copy.stepShare },
    {
      icon: UserPlusIcon,
      title: copy.stepFriendTitle,
      body: fill(copy.stepFriend, { welcome: Math.round(rules.welcomeCapInr) }),
    },
    {
      icon: GiftIcon,
      title: copy.stepYouTitle,
      body: fill(copy.stepYou, {
        pct: Math.round(rules.rewardPct),
        cap: Math.round(rules.rewardCapInr),
      }),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#10B100] via-[#0E9E00] to-[#0A7A00] p-6 text-white shadow-[0_12px_32px_rgb(16_177_0_/_0.25)] sm:p-8 max-sm:p-5">
        <span className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-white/10" />
        <span className="pointer-events-none absolute -bottom-24 right-24 size-48 rounded-full bg-white/[0.07]" />
        <span className="pointer-events-none absolute right-8 top-8 hidden text-white/15 lg:block">
          <GiftIcon className="size-40 stroke-[1.2]" />
        </span>

        <div className="relative grid min-w-0 gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="min-w-0 max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <GiftIcon className="size-3.5" /> {copy.badge}
            </span>
            <h2 className={cn(TYPO.h2, "mt-3 text-2xl sm:text-3xl")}>
              {fill(copy.heroTitle, {
                welcome: Math.round(rules.welcomeCapInr),
                pct: Math.round(rules.rewardPct),
              })}
            </h2>
            <p className={cn(TYPO.chatBubble, "mt-2 text-white")}>{copy.heroBody}</p>
            {data.referredByName ? (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-black/15 px-3 py-1 text-sm font-semibold">
                <UserPlusIcon className="size-4" />
                {fill(copy.invitedBy, { name: data.referredByName })}
              </p>
            ) : null}

            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-white/90">
              {copy.yourCode}
            </p>
            <div className="mt-2 flex items-center">
              <button
                type="button"
                onClick={copyCode}
                className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-white/60 bg-white/10 px-4 py-3 text-left transition hover:bg-white/15 sm:w-auto sm:px-5"
                aria-label={copy.copy}
              >
                <span className="min-w-0 truncate text-xl font-bold tracking-[0.18em] sm:text-2xl sm:tracking-[0.25em]">
                  {data.code}
                </span>
                <span className="flex shrink-0 items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs font-semibold text-[var(--color-brand-primary)]">
                  {copied ? <CheckIcon className="size-3.5" /> : <CopyIcon className="size-3.5" />}
                  {copied ? copy.copied : copy.copy}
                </span>
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:flex sm:flex-wrap sm:gap-3">
              <button
                type="button"
                onClick={shareLink}
                className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full bg-white px-3 py-2.5 text-sm font-semibold sm:px-5 text-[var(--color-brand-primary)] shadow-sm transition hover:bg-white/90"
              >
                <ShareIcon className="size-4 shrink-0" />
                <span className="truncate sm:hidden">{copy.shareShort}</span>
                <span className="hidden sm:inline">{copy.share}</span>
              </button>
              <button
                type="button"
                onClick={() => copyText(`${shareText} ${shareUrl}`, copy.linkCopied)}
                className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full border border-white/50 px-3 py-2.5 text-sm font-semibold sm:px-5 text-white transition hover:bg-white/10"
              >
                <LinkIcon className="size-4 shrink-0" />
                <span className="truncate">{copy.copyLink}</span>
              </button>
            </div>
          </div>

          {/* stats */}
          <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3 lg:w-64">
            <div className="rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
              <p className="text-3xl font-bold">{data.referredCount}</p>
              <p className={cn(TYPO.labelSemibold, "mt-1 text-white")}>{copy.friendsJoined}</p>
            </div>
            <div className="rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
              <p className="text-3xl font-bold">{data.coupons.length}</p>
              <p className={cn(TYPO.labelSemibold, "mt-1 text-white")}>{copy.activeRewards}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* ---------- How it works ---------- */}
        <section className={card}>
          <h3 className={cn(TYPO.h3Bold, "text-[var(--color-brand-black)]")}>
            {copy.howItWorks}
          </h3>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {steps.map(({ icon: StepIcon, title, body }, i) => (
              <li key={title} className="relative flex gap-4 sm:block">
                {i < steps.length - 1 ? (
                  <span className="absolute left-[3.25rem] top-6 hidden h-px w-[calc(100%-3rem)] border-t-2 border-dashed border-[var(--color-brand-primary)]/25 sm:block" />
                ) : null}
                <div className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)]">
                  <StepIcon className="size-6" />
                  <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-[10px] font-bold text-white ring-2 ring-white">
                    {i + 1}
                  </span>
                </div>
                <div className="min-w-0">
                <p className={cn(TYPO.chatCardText, "text-[var(--color-brand-black)] sm:mt-3")}>
                  {title}
                </p>
                <p className={cn(TYPO.chatBubble, "mt-1 text-black/70")}>{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={cn(TYPO.chatBubble, "mt-5 rounded-2xl bg-black/[0.04] px-4 py-3 text-black/70")}>
            {fill(copy.stepValidity, { days: rules.validityDays })}
          </p>
        </section>

        {/* ---------- Rewards ---------- */}
        <section className={card}>
          <h3 className={cn(TYPO.h3Bold, "text-[var(--color-brand-black)]")}>
            {copy.yourRewards}
          </h3>
          {data.coupons.length === 0 ? (
            <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-black/10 px-4 py-8 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)]">
                <TicketIcon className="size-7" />
              </span>
              <p className={cn(TYPO.chatBubble, "mt-3 max-w-[16rem] text-black/70")}>{copy.noRewards}</p>
              <button
                type="button"
                onClick={shareLink}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-primary)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
              >
                <ShareIcon className="size-3.5" />
                {copy.share}
              </button>
            </div>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {data.coupons.map((c) => (
                <RewardTicket key={c.couponId} coupon={c} copy={copy} />
              ))}
            </ul>
          )}
          {data.pastCoupons.length > 0 ? (
            <>
              <p className={cn(TYPO.caption, "mt-6 uppercase tracking-wide text-black/50")}>
                {copy.pastRewards}
              </p>
              <ul className="mt-3 flex flex-col gap-3">
                {data.pastCoupons.map((c) => (
                  <RewardTicket key={`past-${c.couponId}`} coupon={c} copy={copy} />
                ))}
              </ul>
            </>
          ) : null}
        </section>
      </div>

      {/* ---------- Friends ---------- */}
      {data.referredCount > 0 || data.friends.length > 0 ? (
        <section className={card}>
          <div className="flex items-center justify-between gap-3">
            <h3 className={cn(TYPO.h3Bold, "text-[var(--color-brand-black)]")}>
              {copy.yourFriends}
            </h3>
            <span className="rounded-full bg-black/[0.05] px-2.5 py-0.5 text-sm font-semibold text-black/70">
              {data.referredCount}
            </span>
          </div>
          {data.friends.length === 0 ? (
            <p className={cn(TYPO.chatBubble, "mt-3 text-black/70")}>{copy.noFriends}</p>
          ) : (
            <ul className="mt-2 divide-y divide-black/[0.06]">
              {data.friends.map((f, i) => (
                <FriendRow key={`${f.name}-${i}`} friend={f} copy={copy} />
              ))}
            </ul>
          )}
        </section>
      ) : null}
    </div>
  );
}
