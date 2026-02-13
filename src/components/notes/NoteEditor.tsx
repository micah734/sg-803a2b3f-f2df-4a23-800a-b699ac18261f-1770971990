import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Pen, 
  Highlighter, 
  Eraser, 
  Type, 
  StickyNote, 
  Circle, 
  Square,
  Triangle,
  Minus,
  Image as ImageIcon,
  Mic,
  Upload,
  ZoomIn,
  Pointer,
  Undo2,
  Redo2,
  Palette,
  Settings2,
  Play,
  Pause,
  Volume2
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Slider } from "@/components/ui/slider";
import { CloudStoragePanel } from "./CloudStoragePanel";
import { NoteCardsPanel } from "./NoteCardsPanel";
import { DrawingCanvas } from "./DrawingCanvas";

interface NoteEditorProps {
  noteId: string | null;
  isPrimary: boolean;
}

type Tool = "pen" | "highlighter" | "eraser" | "text" | "shape" | "laser" | "select";

interface AudioAttachment {
  id: string;
  name: string;
  duration: number;
  url: string;
}

export default function NoteEditor({ noteId, isPrimary }: NoteEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeTool, setActiveTool] = useState<Tool>("pen");
  const [penColor, setPenColor] = useState("#2563eb");
  const [penSize, setPenSize] = useState(3);
  const [isDrawing, setIsDrawing] = useState(false);
  const [audioAttachments, setAudioAttachments] = useState<AudioAttachment[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const colors = [
    "#000000", "#2563eb", "#dc2626", "#16a34a", "#ea580c", 
    "#9333ea", "#0891b2", "#ca8a04", "#ec4899"
  ];

  const handleStartRecording = () => {
    setIsRecording(true);
    // In a real implementation, this would start audio recording
    setTimeout(() => {
      setIsRecording(false);
      const newAudio: AudioAttachment = {
        id: `audio-${Date.now()}`,
        name: `Recording ${audioAttachments.length + 1}`,
        duration: 45,
        url: ""
      };
      setAudioAttachments([...audioAttachments, newAudio]);
    }, 3000);
  };

  const handleUploadAudio = () => {
    // In a real implementation, this would open file picker
    const newAudio: AudioAttachment = {
      id: `audio-${Date.now()}`,
      name: "Uploaded Audio.mp3",
      duration: 180,
      url: ""
    };
    setAudioAttachments([...audioAttachments, newAudio]);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!noteId && isPrimary) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Pen className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">No Note Selected</h2>
          <p className="text-muted-foreground">
            Select a note from the sidebar or create a new one to start taking notes
          </p>
          <Button>Create New Note</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Toolbar */}
      <div className="border-b border-border bg-card/30 backdrop-blur-sm p-2">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Drawing Tools */}
          <div className="flex items-center gap-1">
            <Button
              variant={activeTool === "pen" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTool("pen")}
              title="Pen"
            >
              <Pen className="w-4 h-4" />
            </Button>
            <Button
              variant={activeTool === "highlighter" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTool("highlighter")}
              title="Highlighter"
            >
              <Highlighter className="w-4 h-4" />
            </Button>
            <Button
              variant={activeTool === "eraser" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTool("eraser")}
              title="Eraser"
            >
              <Eraser className="w-4 h-4" />
            </Button>
            <Button
              variant={activeTool === "laser" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTool("laser")}
              title="Laser Pointer"
            >
              <Pointer className="w-4 h-4" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-6" />

          {/* Text & Elements */}
          <div className="flex items-center gap-1">
            <Button
              variant={activeTool === "text" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTool("text")}
              title="Text Box"
            >
              <Type className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" title="Sticky Note">
              <StickyNote className="w-4 h-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={activeTool === "shape" ? "default" : "ghost"}
                  size="sm"
                  title="Shapes"
                >
                  <Circle className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Circle className="w-4 h-4 mr-2" /> Circle
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Square className="w-4 h-4 mr-2" /> Square
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Triangle className="w-4 h-4 mr-2" /> Triangle
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Minus className="w-4 h-4 mr-2" /> Line
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Separator orientation="vertical" className="h-6" />

          {/* Color Picker */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <div 
                  className="w-5 h-5 rounded border-2 border-border" 
                  style={{ backgroundColor: penColor }}
                />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <div className="grid grid-cols-3 gap-2 p-2">
                {colors.map(color => (
                  <button
                    key={color}
                    className="w-8 h-8 rounded border-2 border-border hover:scale-110 transition-transform"
                    style={{ backgroundColor: color }}
                    onClick={() => setPenColor(color)}
                  />
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Pen Size */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" title="Pen Size">
                <Settings2 className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48">
              <div className="p-3 space-y-2">
                <div className="text-xs text-muted-foreground">Pen Size: {penSize}px</div>
                <Slider
                  value={[penSize]}
                  onValueChange={(v) => setPenSize(v[0])}
                  min={1}
                  max={20}
                  step={1}
                />
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Separator orientation="vertical" className="h-6" />

          {/* Undo/Redo */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" title="Undo">
              <Undo2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" title="Redo">
              <Redo2 className="w-4 h-4" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-6" />

          {/* Media */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" title="Insert Image">
              <ImageIcon className="w-4 h-4" />
            </Button>
            <Button 
              variant={isRecording ? "destructive" : "ghost"} 
              size="sm" 
              title="Record Audio"
              onClick={handleStartRecording}
            >
              <Mic className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" title="Upload Audio" onClick={handleUploadAudio}>
              <Upload className="w-4 h-4" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-6" />

          <Button variant="ghost" size="sm" title="Zoom">
            <ZoomIn className="w-4 h-4" />
          </Button>

          <Separator orientation="vertical" className="h-6" />

          <CloudStoragePanel />
          <NoteCardsPanel />
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-hidden relative">
        <ScrollArea className="h-full">
          <div className="min-h-full p-8">
            <Card className="w-full max-w-4xl mx-auto aspect-[8.5/11] bg-white dark:bg-card shadow-lg relative">
              <DrawingCanvas
                width={816}
                height={1056}
                tool={activeTool}
                color={penColor}
                size={penSize}
                onDrawingChange={() => {}}
              />
            </Card>

            {/* Audio Attachments */}
            {audioAttachments.length > 0 && (
              <div className="max-w-4xl mx-auto mt-6 space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground">Audio Attachments</h3>
                {audioAttachments.map(audio => (
                  <Card key={audio.id} className="p-4">
                    <div className="flex items-center gap-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setPlayingAudio(playingAudio === audio.id ? null : audio.id)}
                      >
                        {playingAudio === audio.id ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </Button>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{audio.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {formatDuration(audio.duration)}
                        </div>
                      </div>
                      <Volume2 className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Recording Indicator */}
        {isRecording && (
          <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-4 py-2 rounded-full flex items-center gap-2 shadow-lg animate-pulse">
            <div className="w-2 h-2 bg-destructive-foreground rounded-full animate-ping" />
            <span className="text-sm font-medium">Recording...</span>
          </div>
        )}
      </div>
    </div>
  );
}