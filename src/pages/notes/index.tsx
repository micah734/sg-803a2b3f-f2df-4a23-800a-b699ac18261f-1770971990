import React, { useState } from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { 
  FileText, 
  FolderTree, 
  Search, 
  Plus, 
  Settings, 
  SplitSquareHorizontal,
  Home,
  Grid3x3,
  Upload,
  Mic,
  Tag
} from "lucide-react";
import Link from "next/link";
import NotesSidebar from "@/components/notes/NotesSidebar";
import NoteEditor from "@/components/notes/NoteEditor";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SearchPanel } from "@/components/notes/SearchPanel";
import { DocumentImport } from "@/components/notes/DocumentImport";

export interface Note {
  id: string;
  title: string;
  content: string;
  preview: string;
  lastModified: Date;
  folder?: string;
  tags: string[];
  pages: Array<{
    id: string;
    content: string;
    drawingData?: string;
  }>;
  currentPage: number;
}

export default function NotesApp() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [splitScreenMode, setSplitScreenMode] = useState(false);
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchPanelOpen, setSearchPanelOpen] = useState(false);
  
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "note-1",
      title: "Welcome to NoteSphere",
      content: "Learn how to use NoteSphere for effective note-taking...",
      preview: "Learn how to use NoteSphere for effective note-taking...",
      lastModified: new Date(),
      tags: ["tutorial", "getting-started"],
      pages: [
        { id: "page-1", content: "Welcome to NoteSphere! This is your first note." }
      ],
      currentPage: 0
    },
    {
      id: "note-2",
      title: "Features Overview",
      content: "Explore all the powerful features available...",
      preview: "Explore all the powerful features available...",
      lastModified: new Date(),
      tags: ["tutorial"],
      pages: [
        { id: "page-1", content: "NoteSphere offers powerful note-taking features." }
      ],
      currentPage: 0
    },
    {
      id: "note-3",
      title: "Project Planning",
      content: "Initial brainstorming and project roadmap...",
      preview: "Initial brainstorming and project roadmap...",
      lastModified: new Date(),
      tags: ["work", "planning"],
      pages: [
        { id: "page-1", content: "Project planning notes..." }
      ],
      currentPage: 0
    }
  ]);

  const handleCreateNote = () => {
    const newNote: Note = {
      id: `note-${Date.now()}`,
      title: "Untitled Note",
      content: "",
      preview: "New note...",
      lastModified: new Date(),
      tags: [],
      pages: [
        { id: `page-${Date.now()}`, content: "" }
      ],
      currentPage: 0
    };
    setNotes(prev => [newNote, ...prev]);
    setSelectedNote(newNote.id);
  };

  const handleDocumentImport = async (file: File) => {
    const newNote: Note = {
      id: `note-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ""),
      content: `Imported from ${file.name}`,
      preview: `Imported document: ${file.name}`,
      lastModified: new Date(),
      tags: ["imported"],
      pages: [
        { 
          id: `page-${Date.now()}`, 
          content: `Document: ${file.name}\nType: ${file.type}\nSize: ${(file.size / 1024).toFixed(2)} KB\n\nContent will be displayed here after processing.`
        }
      ],
      currentPage: 0
    };
    
    setNotes(prev => [newNote, ...prev]);
    setSelectedNote(newNote.id);
  };

  const handleUpdateNote = (noteId: string, updates: Partial<Note>) => {
    setNotes(prev => prev.map(note => 
      note.id === noteId 
        ? { ...note, ...updates, lastModified: new Date() }
        : note
    ));
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
    if (selectedNote === noteId) {
      setSelectedNote(null);
    }
  };

  const currentNote = notes.find(n => n.id === selectedNote);

  return (
    <>
      <SEO 
        title="Notes - NoteSphere"
        description="Your digital note-taking workspace"
      />
      <div className="h-screen flex flex-col bg-background overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="h-14 border-b border-border bg-card/50 backdrop-blur-lg flex items-center px-4 gap-4 flex-shrink-0 z-10">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg hidden sm:inline">NoteSphere</span>
          </Link>
          
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search notes..." 
                className="pl-10 bg-background/50 cursor-pointer"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchPanelOpen(true)}
                readOnly
              />
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <DocumentImport onImport={handleDocumentImport} />
            <Button
              variant={splitScreenMode ? "default" : "ghost"}
              size="sm"
              onClick={() => setSplitScreenMode(!splitScreenMode)}
              title="Split Screen Mode"
            >
              <SplitSquareHorizontal className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
            <ThemeSwitch />
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          {sidebarOpen && (
            <NotesSidebar 
              notes={notes}
              onSelectNote={setSelectedNote}
              selectedNote={selectedNote}
              searchQuery={searchQuery}
              onCreateNote={handleCreateNote}
              onDeleteNote={handleDeleteNote}
            />
          )}

          {/* Editor Area */}
          <div className="flex-1 flex overflow-hidden">
            {splitScreenMode ? (
              <>
                <div className="flex-1 border-r border-border">
                  <NoteEditor 
                    note={currentNote}
                    onUpdateNote={handleUpdateNote}
                    isPrimary={true} 
                  />
                </div>
                <div className="flex-1">
                  <NoteEditor 
                    note={undefined}
                    onUpdateNote={handleUpdateNote}
                    isPrimary={false} 
                  />
                </div>
              </>
            ) : (
              <NoteEditor 
                note={currentNote}
                onUpdateNote={handleUpdateNote}
                isPrimary={true} 
              />
            )}
          </div>
        </div>
      </div>

      <SearchPanel
        open={searchPanelOpen}
        onOpenChange={setSearchPanelOpen}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        notes={notes}
        onSelectNote={(noteId) => {
          setSelectedNote(noteId);
          setSearchPanelOpen(false);
        }}
      />
    </>
  );
}