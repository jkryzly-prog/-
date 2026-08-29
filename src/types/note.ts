export type NoteColor = 'amber' | 'blue' | 'emerald' | 'rose' | 'purple' | 'slate';

export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  color: NoteColor;
  isPinned: boolean;
  tags: string[];
  createdAt: string; // ISO String
  updatedAt: string; // ISO String
}

export const CATEGORIES = [
  'عام',
  'العمل',
  'شخصي',
  'الدراسة',
  'أفكار',
  'قائمة المهام'
] as const;

export const COLOR_CLASSES: Record<NoteColor, { bg: string; border: string; badge: string; ring: string }> = {
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300',
    ring: 'focus:ring-amber-500',
  },
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-950/40',
    border: 'border-blue-200 dark:border-blue-800',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300',
    ring: 'focus:ring-blue-500',
  },
  emerald: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300',
    ring: 'focus:ring-emerald-500',
  },
  rose: {
    bg: 'bg-rose-50 dark:bg-rose-950/40',
    border: 'border-rose-200 dark:border-rose-800',
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300',
    ring: 'focus:ring-rose-500',
  },
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-950/40',
    border: 'border-purple-200 dark:border-purple-800',
    badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-300',
    ring: 'focus:ring-purple-500',
  },
  slate: {
    bg: 'bg-slate-100 dark:bg-slate-800/60',
    border: 'border-slate-300 dark:border-slate-700',
    badge: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
    ring: 'focus:ring-slate-500',
  },
};
