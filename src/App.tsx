import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { NotesPanel } from './components/NotesPanel';
import { Message, Note, StudyMode } from './types';
import { getTutorResponse } from './services/gemini';
import { v4 as uuidv4 } from 'uuid';

export default function App() {
  const [subject, setSubject] = useState('General Study');
  const [mode, setMode] = useState<StudyMode>('explain');
  const [messages, setMessages] = useState<Message[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load initial state if any (optional)
  useEffect(() => {
    const savedNotes = localStorage.getItem('study-notes');
    if (savedNotes) {
      try {
        const parsed = JSON.parse(savedNotes);
        setNotes(parsed.map((n: any) => ({ ...n, date: new Date(n.date) })));
      } catch (e) {
        console.error('Failed to parse saved notes', e);
      }
    }
  }, []);

  // Save notes to local storage
  useEffect(() => {
    localStorage.setItem('study-notes', JSON.stringify(notes));
  }, [notes]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const history = messages.map((msg) => ({
        role: msg.role,
        parts: [{ text: msg.content }],
      }));

      const response = await getTutorResponse(mode, subject, history, content);
      
      const botMessage: Message = {
        id: uuidv4(),
        role: 'model',
        content: response.text || 'Sorry, I encountered an error.',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error getting tutor response:', error);
      const errorMessage: Message = {
        id: uuidv4(),
        role: 'model',
        content: 'I am having trouble connecting to my brain right now. Please try again in a moment.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveNote = (content: string) => {
    const newNote: Note = {
      id: uuidv4(),
      title: subject,
      content: content.slice(0, 200) + (content.length > 200 ? '...' : ''),
      date: new Date(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="flex bg-stone-50 h-screen overflow-hidden">
      <Sidebar 
        currentMode={mode} 
        setMode={setMode} 
        subject={subject} 
        setSubject={setSubject} 
      />
      
      <main className="flex-1 flex overflow-hidden">
        <ChatWindow 
          messages={messages} 
          onSendMessage={handleSendMessage} 
          isLoading={isLoading}
          subject={subject}
          onSaveNote={handleSaveNote}
        />
        
        <NotesPanel 
          notes={notes} 
          onDeleteNote={handleDeleteNote} 
        />
      </main>
    </div>
  );
}
