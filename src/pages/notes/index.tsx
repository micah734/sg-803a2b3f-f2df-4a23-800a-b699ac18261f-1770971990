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

export default function NotesApp() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [splitScreenMode, setSplitScreenMode] = useState(false);
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchPanelOpen, setSearchPanelOpen] = useState(false);

  const handleDocumentImport = (file: File) => {
    console.log("Importing document:", file.name);
  };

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
              onSelectNote={setSelectedNote}
              selectedNote={selectedNote}
              searchQuery={searchQuery}
            />
          )}

          {/* Editor Area */}
          <div className="flex-1 flex overflow-hidden">
            {splitScreenMode ? (
              <>
                <div className="flex-1 border-r border-border">
                  <NoteEditor noteId={selectedNote} isPrimary={true} />
                </div>
                <div className="flex-1">
                  <NoteEditor noteId={null} isPrimary={false} />
                </div>
              </>
            ) : (
              <NoteEditor noteId={selectedNote} isPrimary={true} />
            )}
          </div>
        </div>
      </div>

      <SearchPanel
        open={searchPanelOpen}
        onOpenChange={setSearchPanelOpen}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
    </>
  );
}