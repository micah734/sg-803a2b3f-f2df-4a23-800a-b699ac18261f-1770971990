import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FolderTree, 
  FileText, 
  Plus, 
  ChevronRight, 
  ChevronDown,
  MoreVertical,
  Upload,
  Tag,
  Grid3x3
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Note {
  id: string;
  title: string;
  preview: string;
  lastModified: Date;
  folder?: string;
  tags: string[];
}

interface Folder {
  id: string;
  name: string;
  notes: Note[];
  subfolders: Folder[];
  expanded: boolean;
}

interface NotesSidebarProps {
  onSelectNote: (noteId: string | null) => void;
  selectedNote: string | null;
  searchQuery: string;
}

export default function NotesSidebar({ onSelectNote, selectedNote, searchQuery }: NotesSidebarProps) {
  const [folders, setFolders] = useState<Folder[]>([
    {
      id: "1",
      name: "Getting Started",
      expanded: true,
      notes: [
        {
          id: "note-1",
          title: "Welcome to NoteSphere",
          preview: "Learn how to use NoteSphere for effective note-taking...",
          lastModified: new Date(),
          tags: ["tutorial", "getting-started"]
        },
        {
          id: "note-2",
          title: "Features Overview",
          preview: "Explore all the powerful features available...",
          lastModified: new Date(),
          tags: ["tutorial"]
        }
      ],
      subfolders: []
    },
    {
      id: "2",
      name: "My Notes",
      expanded: true,
      notes: [
        {
          id: "note-3",
          title: "Project Planning",
          preview: "Initial brainstorming and project roadmap...",
          lastModified: new Date(),
          tags: ["work", "planning"]
        }
      ],
      subfolders: [
        {
          id: "2-1",
          name: "Work",
          expanded: false,
          notes: [],
          subfolders: []
        }
      ]
    }
  ]);

  const [activeTab, setActiveTab] = useState("folders");

  const toggleFolder = (folderId: string) => {
    const updateFolders = (folders: Folder[]): Folder[] => {
      return folders.map(folder => {
        if (folder.id === folderId) {
          return { ...folder, expanded: !folder.expanded };
        }
        return { ...folder, subfolders: updateFolders(folder.subfolders) };
      });
    };
    setFolders(updateFolders(folders));
  };

  const renderFolder = (folder: Folder, depth: number = 0) => (
    <div key={folder.id} className="select-none">
      <div 
        className="flex items-center gap-2 px-3 py-2 hover:bg-accent/50 rounded-lg cursor-pointer transition-colors"
        style={{ paddingLeft: `${depth * 12 + 12}px` }}
        onClick={() => toggleFolder(folder.id)}
      >
        {folder.expanded ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        )}
        <FolderTree className="w-4 h-4 text-primary flex-shrink-0" />
        <span className="text-sm font-medium flex-1 truncate">{folder.name}</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100">
              <MoreVertical className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>New Note</DropdownMenuItem>
            <DropdownMenuItem>New Subfolder</DropdownMenuItem>
            <DropdownMenuItem>Rename</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      {folder.expanded && (
        <>
          {folder.notes.map(note => renderNote(note, depth + 1))}
          {folder.subfolders.map(subfolder => renderFolder(subfolder, depth + 1))}
        </>
      )}
    </div>
  );

  const renderNote = (note: Note, depth: number = 0) => (
    <div
      key={note.id}
      className={`flex items-center gap-2 px-3 py-2 hover:bg-accent/50 rounded-lg cursor-pointer transition-colors group ${
        selectedNote === note.id ? "bg-accent" : ""
      }`}
      style={{ paddingLeft: `${depth * 12 + 36}px` }}
      onClick={() => onSelectNote(note.id)}
    >
      <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{note.title}</div>
        <div className="text-xs text-muted-foreground truncate">{note.preview}</div>
      </div>
    </div>
  );

  const allNotes = folders.flatMap(f => [...f.notes, ...f.subfolders.flatMap(sf => sf.notes)]);
  const allTags = Array.from(new Set(allNotes.flatMap(n => n.tags)));

  return (
    <div className="w-64 lg:w-80 border-r border-border bg-card/30 backdrop-blur-sm flex flex-col">
      <div className="p-4 border-b border-border space-y-3">
        <div className="flex items-center gap-2">
          <Button className="flex-1 justify-start" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            New Note
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Import PDF</DropdownMenuItem>
              <DropdownMenuItem>Import DOCX</DropdownMenuItem>
              <DropdownMenuItem>Import PPTX</DropdownMenuItem>
              <DropdownMenuItem>Import Image</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="folders" className="text-xs">
              <FolderTree className="w-3 h-3" />
            </TabsTrigger>
            <TabsTrigger value="tags" className="text-xs">
              <Tag className="w-3 h-3" />
            </TabsTrigger>
            <TabsTrigger value="cards" className="text-xs">
              <Grid3x3 className="w-3 h-3" />
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="flex-1">
        {activeTab === "folders" && (
          <div className="p-2 space-y-1">
            {folders.map(folder => renderFolder(folder))}
          </div>
        )}
        
        {activeTab === "tags" && (
          <div className="p-4 space-y-2">
            {allTags.map(tag => (
              <div
                key={tag}
                className="flex items-center gap-2 px-3 py-2 hover:bg-accent/50 rounded-lg cursor-pointer transition-colors"
              >
                <Tag className="w-4 h-4 text-accent" />
                <span className="text-sm">{tag}</span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {allNotes.filter(n => n.tags.includes(tag)).length}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "cards" && (
          <div className="p-4">
            <Card className="p-6 text-center space-y-2">
              <Grid3x3 className="w-8 h-8 mx-auto text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Create note cards from your content to study
              </p>
              <Button variant="outline" size="sm">
                Create Deck
              </Button>
            </Card>
          </div>
        )}
      </ScrollArea>
    </div>
  );
}