import React from 'react';
import { Pin, Trash2, Edit3, Copy, Tag, Calendar } from 'lucide-react';
import type { Note } from '../types/note';
import { COLOR_CLASSES } from '../types/note';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onDuplicate: (id: string) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  onEdit,
  onDelete,
  onTogglePin,
  onDuplicate,
}) => {
  const colorStyle = COLOR_CLASSES[note.color] || COLOR_CLASSES.amber;

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('ar-EG', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return '';
    }
  };

  return (
    <div
      className={`group relative flex flex-col justify-between p-5 rounded-2xl border transition-all duration-200 hover:shadow-lg ${colorStyle.bg} ${colorStyle.border}`}
    >
      <div>
        {/* Header: Category Badge & Pin Button */}
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs px-2.5 py-1 rounded-md font-semibold ${colorStyle.badge}`}>
            {note.category}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onTogglePin(note.id)}
              title={note.isPinned ? 'إلغاء التثبيت' : 'تثبيت الملاحظة'}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                note.isPinned
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/80 dark:text-amber-300'
                  : 'text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <Pin className={`w-4 h-4 ${note.isPinned ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Note Title */}
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 line-clamp-2 leading-snug">
          {note.title}
        </h3>

        {/* Note Content */}
        <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line mb-4 line-clamp-6 leading-relaxed">
          {note.content}
        </p>
      </div>

      {/* Footer: Tags, Date, Actions */}
      <div className="mt-auto pt-3 border-t border-slate-200/60 dark:border-slate-700/60 space-y-3">
        {/* Tags */}
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 bg-white/60 dark:bg-slate-800/60 px-2 py-0.5 rounded-md border border-slate-200/50 dark:border-slate-700/50"
              >
                <Tag className="w-2.5 h-2.5" />
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(note.createdAt)}
          </span>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onDuplicate(note.id)}
              title="نسخ"
              className="p-1.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 rounded-lg transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onEdit(note)}
              title="تعديل"
              className="p-1.5 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 rounded-lg transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(note.id)}
              title="حذف"
              className="p-1.5 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 rounded-lg transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
