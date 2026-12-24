import type { ReactNode } from "react";
import type { HOME_DASHBOARD_SIDEBAR } from "@/lib/constants/home-dashboard-sidebar";

/** Plain sidebar row — label resolved from `HOME_DASHBOARD_SIDEBAR[labelKey]`. */
export interface DesktopSidebarLink {
  href: string;
  icon: string;
  labelKey: keyof typeof HOME_DASHBOARD_SIDEBAR;
}

export interface DesktopNavLabelLines {
  primary: string;
  secondary?: string;
}

export interface DesktopNavItemProps {
  href?: string;
  iconSrc: string;
  label?: string;
  labelLines?: DesktopNavLabelLines;
  active?: boolean;
  trailing?: ReactNode;
  onClick?: () => void;
  ariaExpanded?: boolean;
  /** Icon-only rail when the desktop sidebar is collapsed. */
  collapsed?: boolean;
  /** When false, skip hover tooltip even if collapsed. */
  showTooltip?: boolean;
}
