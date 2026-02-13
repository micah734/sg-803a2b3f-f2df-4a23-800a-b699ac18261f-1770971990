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

interface SearchResult {
  id: string;
  noteTitle: string;
  preview: string;
  matchType: "text" | "handwriting" | "tag";
  timestamp: Date;
}

interface SearchPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function SearchPanel({ open, onOpenChange, searchQuery, onSearchChange }: SearchPanelProps) {
  const [results] = useState<SearchResult[]>([
    {
      id: "1",
      noteTitle: "Welcome to NoteSphere",
      preview: "...powerful note-taking application with advanced features...",
      matchType: "text",
      timestamp: new Date()
    },
    {
      id: "2",
      noteTitle: "Project Planning",
      preview: "...brainstorming session for Q4 initiatives...",
      matchType: "text",
      timestamp: new Date()
    }
  ]);

  const filteredResults = results.filter(r => 
    searchQuery.length === 0 || 
    r.noteTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            {filteredResults.length === 0 ? (
              <Card className="p-8 text-center">
                <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  {searchQuery ? "No results found" : "Start typing to search"}
                </p>
              </Card>
            ) : (
              <div className="space-y-2">
                {filteredResults.map((result) => (
                  <Card
                    key={result.id}
                    className="p-4 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1">{result.noteTitle}</h3>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                          {result.preview}
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {result.matchType === "text" && "Text Match"}
                            {result.matchType === "handwriting" && "Handwriting (OCR)"}
                            {result.matchType === "tag" && <><Tag className="w-3 h-3 mr-1" />Tag</>}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {result.timestamp.toLocaleDateString()}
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