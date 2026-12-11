export type FamilyProfileArcItem = {
  id: string;
  label: string;
  initials: string;
  selected: boolean;
  badge: number;
  onSelect: () => void;
};

export type FamilyProfileArcMenuProps = {
  title: string;
  items: FamilyProfileArcItem[];
  onClose: () => void;
};

export type FamilyNavCenterSwitcherProps = {
  className?: string;
};
