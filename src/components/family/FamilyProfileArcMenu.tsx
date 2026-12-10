"use client";

import type { CSSProperties } from "react";
import {
  FAMILY_ARC_LAYOUT as L,
  FAMILY_ARC_MENU_UI as UI,
} from "@/lib/constants/family-arc-menu-ui";
import { cn } from "@/lib/utils";
import type { FamilyProfileArcMenuProps } from "@/types/ui/family-profile-arc-menu";

/** Same polar placement as Flutter `_SemiCircleMenu` / `_ArcBubble`. */
function polarStyle(index: number, count: number): CSSProperties {
  const t = count <= 1 ? 0.5 : index / (count - 1);
  const deg = L.startDeg - t * L.sweepDeg;
  const rad = (deg * Math.PI) / 180;
  const cx = L.radiusPx + L.orbitPx * Math.cos(rad);
  const cy = L.radiusPx - L.orbitPx * Math.sin(rad);
  return {
    left: cx - L.bubbleOffsetXPx,
    top: cy - L.bubbleOffsetYPx,
  };
}

export function FamilyProfileArcMenu({
  title,
  items,
  onClose,
}: FamilyProfileArcMenuProps) {
  return (
    <>
      <button
        type="button"
        aria-label="Close"
        className={UI.backdrop}
        onClick={onClose}
      />
      <div className={UI.menuWrap} role="listbox" aria-label={title}>
        <div className={UI.disk}>
          <div className={UI.diskBg} aria-hidden />
          <p className={UI.title}>{title}</p>
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={item.selected}
              spellCheck={false}
              className={UI.bubble}
              style={polarStyle(index, items.length)}
              onClick={item.onSelect}
            >
              <span className={cn(UI.avatar, item.selected && UI.avatarActive)}>
                {item.initials}
                {item.selected ? (
                  <span className={UI.check} aria-hidden>
                    ✓
                  </span>
                ) : null}
                {item.badge > 0 ? (
                  <span className={UI.badge}>
                    {item.badge > 9 ? "9+" : item.badge}
                  </span>
                ) : null}
              </span>
              <span
                spellCheck={false}
                className={cn(UI.label, item.selected && UI.labelActive)}
              >
                {item.label}
              </span>
            </button>
          ))}
          <span className={UI.tip} aria-hidden />
        </div>
      </div>
    </>
  );
}
