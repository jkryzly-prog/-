import type { Note } from '../types/note';
import { useState, useEffect } from 'react';

const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'مرحباً بك في تطبيق الملاحظات! 👋',
    content: 'هذا التطبيق يساعدك على تنظيم أفكارك وملاحظاتك بكل سهولة. يمكنك إضافة ملاحظات جديدة، وتصنيفها، وتلوينها، وتثبيت الملاحظات الهامة في الأعلى.',
    category: 'عام',
    color: 'blue',
    isPinned: true,
    tags: ['ترحيب', 'تعليمات'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'قائمة المشتريات الأسبوعية 🛒',
    content: '- حليب وجبن\n- خضروات وفواكه طازجة\n- خبز أسمر\n- قهوة عربية',
    category: 'قائمة المهام',
    color: 'amber',
    isPinned: false,
    tags: ['تسوق', 'منزل'],
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '3',
    title: 'فكرة مشروع جديد 💡',
    content: 'تطوير تطبيق لإدارة الوقت والمهمات اليومية بتقنية الذكاء الاصطناعي مع دعم اللغة العربية بشكل كامل.',
    category: 'أفكار',
    color: 'emerald',
    isPinned: false,
    tags: ['تقنية', 'ابتكار'],
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
  }
];

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('app_notes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse notes from localStorage:', e);
      }
    }
    return INITIAL_NOTES;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [selectedTag, setSelectedTag] = useState<string>('الكل');

  useEffect(() => {
    localStorage.setItem('app_notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'isPinned'>) => {
    const newNote: Note = {
      ...noteData,
      id: Date.now().toString(),
      isPinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const updateNote = (id: string, updatedFields: Partial<Omit<Note, 'id' | 'createdAt'>>) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? { ...note, ...updatedFields, updatedAt: new Date().toISOString() }
          : note
      )
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const togglePinNote = (id: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, isPinned: !note.isPinned } : note
      )
    );
  };

  const duplicateNote = (id: string) => {
    const noteToDuplicate = notes.find((n) => n.id === id);
    if (noteToDuplicate) {
      const duplicated: Note = {
        ...noteToDuplicate,
        id: Date.now().toString(),
        title: `${noteToDuplicate.title} (نسخة)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setNotes((prev) => [duplicated, ...prev]);
    }
  };

  // Get all unique tags across all notes
  const allTags = Array.from(
    new Set(notes.flatMap((note) => note.tags || []))
  );

  // Filter notes based on search query, category, and tag
  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'الكل' || note.category === selectedCategory;

    const matchesTag =
      selectedTag === 'الكل' || note.tags.includes(selectedTag);

    return matchesSearch && matchesCategory && matchesTag;
  });

  const pinnedNotes = filteredNotes.filter((n) => n.isPinned);
  const unpinnedNotes = filteredNotes.filter((n) => !n.isPinned);

  const exportNotes = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(notes, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `mulahtati_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importNotes = (importedNotes: Note[]) => {
    if (Array.isArray(importedNotes)) {
      setNotes(importedNotes);
    }
  };

  return {
    notes,
    pinnedNotes,
    unpinnedNotes,
    filteredNotes,
    allTags,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedTag,
    setSelectedTag,
    addNote,
    updateNote,
    deleteNote,
    togglePinNote,
    duplicateNote,
    exportNotes,
    importNotes,
  };
}
