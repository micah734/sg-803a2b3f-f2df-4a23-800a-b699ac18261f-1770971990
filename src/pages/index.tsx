import React from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { FileText, Mic, FolderTree, SplitSquareHorizontal, Sparkles, Cloud, PenTool, Search } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <SEO 
        title="NoteSphere - Advanced Note-Taking for Students & Professionals"
        description="Cross-platform digital note-taking application with annotation, audio attachments, and seamless cloud integration. Built for iPad and web."
      />
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
          <nav className="container flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">NoteSphere</span>
            </div>
            <div className="flex items-center gap-4">
              <ThemeSwitch />
              <Link href="/notes">
                <Button>Launch App</Button>
              </Link>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="inline-block">
                <span className="text-sm font-mono font-semibold tracking-wider uppercase text-accent px-4 py-2 bg-accent/10 rounded-full border border-accent/20">
                  Web Preview Available Now
                </span>
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
                Your Notes,
                <br />
                <span className="text-primary">Elevated</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Professional note-taking with annotation, audio integration, and seamless cloud sync. Built for students and professionals who demand more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/notes">
                  <Button size="lg" className="text-lg px-8 py-6 h-auto">
                    Try Web App
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h2>
              <p className="text-xl text-muted-foreground">Everything you need for professional note-taking</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 space-y-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-2">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <PenTool className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Fluid Annotation</h3>
                <p className="text-muted-foreground">Pressure-sensitive ink, highlighters, and shape recognition for precise note-taking</p>
              </Card>

              <Card className="p-6 space-y-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-2">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Mic className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">Audio Integration</h3>
                <p className="text-muted-foreground">Record or attach audio files directly to your notes with simple playback controls</p>
              </Card>

              <Card className="p-6 space-y-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-2">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <FolderTree className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Smart Organization</h3>
                <p className="text-muted-foreground">Hierarchical folders, tags, and internal linking for connected knowledge management</p>
              </Card>

              <Card className="p-6 space-y-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-2">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <SplitSquareHorizontal className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">Split-Screen Mode</h3>
                <p className="text-muted-foreground">Work with two notes simultaneously with independent scrolling and shared tools</p>
              </Card>

              <Card className="p-6 space-y-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-2">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Multi-Format Import</h3>
                <p className="text-muted-foreground">Annotate PDFs, PPTX, DOCX, and images with full editing capabilities</p>
              </Card>

              <Card className="p-6 space-y-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-2">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Cloud className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">Cloud Sync</h3>
                <p className="text-muted-foreground">Direct integration with iCloud, Google Drive, and OneDrive for seamless access</p>
              </Card>

              <Card className="p-6 space-y-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-2">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Search className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Powerful Search</h3>
                <p className="text-muted-foreground">Search across all content including handwriting with OCR technology</p>
              </Card>

              <Card className="p-6 space-y-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-2">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">Note Cards</h3>
                <p className="text-muted-foreground">Generate flashcards from your notes for efficient study and review</p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container">
            <Card className="relative overflow-hidden border-2">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent" />
              <div className="relative p-12 md:p-16 text-center space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold">Ready to transform your note-taking?</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Join thousands of students and professionals using NoteSphere
                </p>
                <Link href="/notes">
                  <Button size="lg" className="text-lg px-8 py-6 h-auto">
                    Get Started Free
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50 py-12 px-4">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-bold">NoteSphere</span>
              </div>
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} NoteSphere. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}