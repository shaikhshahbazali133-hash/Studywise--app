import React from 'react';
import { StickyNote, Trash2, Calendar, ChevronRight } from 'lucide-react';
import { Note } from '../types';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';

interface NotesPanelProps {
  notes: Note[];
  onDeleteNote: (id: string) => void;
}

export const NotesPanel: React.FC<NotesPanelProps> = ({ notes, onDeleteNote }) => {
  return (
    <div className="w-80 bg-stone-50 border-l border-stone-200 h-screen flex flex-col">
      <div className="p-6 border-b border-stone-200 bg-white">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-display font-bold text-stone-800">Study Notes</h2>
          <span className="bg-stone-100 text-stone-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
            {notes.length}
          </span>
        </div>
        <p className="text-[10px] text-stone-400 font-medium uppercase tracking-wider">Saved takeaways</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {notes.length === 0 && (
          <div className="h-40 flex flex-col items-center justify-center text-center opacity-40">
            <StickyNote size={32} className="text-stone-300 mb-2" />
            <p className="text-xs text-stone-500 font-medium">No notes saved yet</p>
          </div>
        )}

        <AnimatePresence initial={false}>
          {notes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm group hover:border-brand-300 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 text-brand-600">
                  <StickyNote size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{note.title}</span>
                </div>
                <button 
                  onClick={() => onDeleteNote(note.id)}
                  className="text-stone-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              
              <p className="text-xs text-stone-600 line-clamp-3 mb-3 leading-relaxed">
                {note.content}
              </p>
              
              <div className="flex items-center justify-between pt-3 border-t border-stone-50">
                <div className="flex items-center gap-1 text-[10px] text-stone-400 font-medium">
                  <Calendar size={10} />
                  {format(note.date, 'MMM d, h:mm a')}
                </div>
                <button className="text-brand-600 hover:text-brand-700 transition-colors">
                  <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
