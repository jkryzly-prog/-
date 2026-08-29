import { useState, useEffect } from 'react';
import { Pin, FileText, Plus } from 'lucide-react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { NoteCard } from './components/NoteCard';
import { NoteModal } from './components/NoteModal';
import { useNotes } from './hooks/useNotes';
import type { Note } from './types/note';

export function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const {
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
  } = useNotes();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  const handleOpenCreateModal = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSaveNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'isPinned'>) => {
    if (editingNote) {
      updateNote(editingNote.id, noteData);
    } else {
      addNote(noteData);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans pb-16 transition-colors duration-200">
      <Header
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenCreateModal={handleOpenCreateModal}
        onExport={exportNotes}
        onImport={importNotes}
        totalNotes={notes.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Search & Filter Section */}
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedTag={selectedTag}
          setSelectedTag={setSelectedTag}
          allTags={allTags}
        />

        {/* Notes Grid Display */}
        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-1">
              لا توجد ملاحظات
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              {searchQuery || selectedCategory !== 'الكل' || selectedTag !== 'الكل'
                ? 'لم يتم العثور على أي ملاحظات تطابق معايير البحث والتصفية.'
                : 'ابدأ بإضافة ملاحظتك الأولى وحسّن تنظيم يومك وأفكارك.'}
            </p>
            <button
              onClick={handleOpenCreateModal}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              إضافة ملاحظة جديدة
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Pinned Notes Section */}
            {pinnedNotes.length > 0 && (
              <section>
                <div className="flex items-center gap-2 mb-4 text-slate-700 dark:text-slate-300 font-bold text-base">
                  <Pin className="w-4 h-4 text-amber-500 fill-current" />
                  <h2>الملاحظات المثبتة ({pinnedNotes.length})</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {pinnedNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onEdit={handleOpenEditModal}
                      onDelete={deleteNote}
                      onTogglePin={togglePinNote}
                      onDuplicate={duplicateNote}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Other Unpinned Notes Section */}
            {unpinnedNotes.length > 0 && (
              <section>
                {pinnedNotes.length > 0 && (
                  <h2 className="text-slate-700 dark:text-slate-300 font-bold text-base mb-4">
                    جميع الملاحظات ({unpinnedNotes.length})
                  </h2>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {unpinnedNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onEdit={handleOpenEditModal}
                      onDelete={deleteNote}
                      onTogglePin={togglePinNote}
                      onDuplicate={duplicateNote}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Create / Edit Modal */}
      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
        initialNote={editingNote}
      />
    </div>
  );
}

export default App;
