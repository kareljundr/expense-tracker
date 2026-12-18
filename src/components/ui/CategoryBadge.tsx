import { CATEGORY_ICONS, CATEGORY_MAP } from '../../constants/categories';
import type { CategoryId } from '../../types/transaction';

interface CategoryBadgeProps {
  categoryId: CategoryId;
  showLabel?: boolean;
}

export function CategoryBadge({ categoryId, showLabel = true }: CategoryBadgeProps) {
  const meta = CATEGORY_MAP[categoryId] ?? CATEGORY_MAP.other;
  const Icon = CATEGORY_ICONS[categoryId] ?? CATEGORY_ICONS.other;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${meta.badgeBgLight} ${meta.badgeBgDark} ${meta.badgeTextLight} ${meta.badgeTextDark}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {showLabel && <span>{meta.label}</span>}
    </span>
  );
}
