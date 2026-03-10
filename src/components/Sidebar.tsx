import React from 'react';
import { 
  BookOpen, 
  BrainCircuit, 
  HelpCircle, 
  Layers, 
  FileText,
  Plus,
  Settings,
  GraduationCap
} from 'lucide-react';
import { StudyMode } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  currentMode: StudyMode;
  setMode: (mode: StudyMode) => void;
  subject: string;
  setSubject: (subject: string) => void;
}

const MODES: { id: StudyMode; label: string; icon: React.ReactNode; description: string }[] = [
  { id: 'explain', label: 'Explain', icon: <BrainCircuit size={18} />, description: 'Simple explanations' },
  { id: 'deep-dive', label: 'Deep Dive', icon: <BookOpen size={18} />, description: 'In-depth analysis' },
  { id: 'quiz', label: 'Quiz Me', icon: <HelpCircle size={18} />, description: 'Test your knowledge' },
  { id: 'flashcards', label: 'Flashcards', icon: <Layers size={18} />, description: 'Memory training' },
  { id: 'summarize', label: 'Summarize', icon: <FileText size={18} />, description: 'Key takeaways' },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentMode, setMode, subject, setSubject }) => {
  return (
    <div className="w-72 bg-white border-r border-stone-200 h-screen flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-stone-100">
        <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
          <GraduationCap size={24} />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg leading-tight">StudyWise</h1>
          <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">AI Tutor</p>
        </div>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        <div>
          <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-3 block">
            Current Subject
          </label>
          <div className="relative">
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Quantum Physics"
              className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-3 block">
            Study Mode
          </label>
          <div className="space-y-1">
            {MODES.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setMode(mode.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group",
                  currentMode === mode.id 
                    ? "bg-brand-50 text-brand-700 font-medium border border-brand-100" 
                    : "text-stone-600 hover:bg-stone-50 border border-transparent"
                )}
              >
                <span className={cn(
                  "p-1.5 rounded-md transition-colors",
                  currentMode === mode.id ? "bg-brand-100 text-brand-600" : "bg-stone-100 text-stone-500 group-hover:bg-stone-200"
                )}>
                  {mode.icon}
                </span>
                <div className="text-left">
                  <div className="block">{mode.label}</div>
                  <div className="text-[10px] text-stone-400 font-normal">{mode.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-stone-100">
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50 rounded-lg transition-colors">
          <Settings size={16} />
          Settings
        </button>
      </div>
    </div>
  );
};
