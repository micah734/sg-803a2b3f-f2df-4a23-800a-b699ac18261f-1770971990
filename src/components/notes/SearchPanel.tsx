import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Search, X, FileText, Tag } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Note } from "@/pages/notes/index";

interface SearchPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  notes: Note[];
  onSelectNote: (noteId: string) => void;
}

export function SearchPanel({ 
  open, 
  onOpenChange, 
  searchQuery, 
  onSearchChange,
  notes,
  onSelectNote
}: SearchPanelProps) {
  
  const filteredNotes = notes.filter(note => {
    if (!searchQuery) return false;
    const query = searchQuery.toLowerCase();
    
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query) ||
      note.tags.some(tag => tag.toLowerCase().includes(query)) ||
      note.pages.some(page => page.content.toLowerCase().includes(query))
    );
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Search Notes</DialogTitle>
          <DialogDescription>
            Search across all notes, including text, handwriting (OCR), and tags
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search for content, tags, or dates..."
              className="pl-10 pr-10"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
              </button>
            )}
          </div>

          <ScrollArea className="h-[400px]">
            {filteredNotes.length === 0 ? (
              <Card className="p-8 text-center">
                <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  {searchQuery ? "No results found" : "Start typing to search"}
                </p>
              </Card>
            ) : (
              <div className="space-y-2">
                {filteredNotes.map((note) => (
                  <Card
                    key={note.id}
                    className="p-4 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => onSelectNote(note.id)}
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1">{note.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                          {note.preview || note.content}
                        </p>
                        <div className="flex items-center gap-2 flex-wrap">
                          {note.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              <Tag className="w-3 h-3 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                          <span className="text-xs text-muted-foreground">
                            {note.lastModified.toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}