import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, FileText, Image as ImageIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DocumentImportProps {
  onImport: (file: File) => void;
}

export function DocumentImport({ onImport }: DocumentImportProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (accept: string) => {
    if (fileInputRef.current) {
      fileInputRef.current.accept = accept;
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file);
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => handleFileSelect(".pdf")}>
            <FileText className="w-4 h-4 mr-2" />
            PDF Document
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleFileSelect(".docx")}>
            <FileText className="w-4 h-4 mr-2" />
            Word Document
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleFileSelect(".pptx")}>
            <FileText className="w-4 h-4 mr-2" />
            PowerPoint
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleFileSelect(".jpg,.jpeg,.png")}>
            <ImageIcon className="w-4 h-4 mr-2" />
            Image (JPG/PNG)
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}