import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Grid3x3, 
  Plus, 
  Trash2, 
  Edit, 
  Play,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Star,
  StarOff
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Flashcard {
  id: string;
  front: string;
  back: string;
  starred: boolean;
  mastery: number;
}

interface Deck {
  id: string;
  name: string;
  cards: Flashcard[];
  lastStudied?: Date;
}

export function NoteCardsPanel() {
  const [decks, setDecks] = useState<Deck[]>([
    {
      id: "deck-1",
      name: "Biology Chapter 3",
      cards: [
        {
          id: "card-1",
          front: "What is the powerhouse of the cell?",
          back: "Mitochondria - produces ATP through cellular respiration",
          starred: true,
          mastery: 3
        },
        {
          id: "card-2",
          front: "Define photosynthesis",
          back: "The process by which plants convert light energy into chemical energy stored in glucose",
          starred: false,
          mastery: 2
        }
      ],
      lastStudied: new Date()
    },
    {
      id: "deck-2",
      name: "History Terms",
      cards: [],
      lastStudied: undefined
    }
  ]);

  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);
  const [studyMode, setStudyMode] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);

  const handleCreateDeck = () => {
    const newDeck: Deck = {
      id: `deck-${Date.now()}`,
      name: "New Deck",
      cards: []
    };
    setDecks([...decks, newDeck]);
  };

  const handleDeleteDeck = (deckId: string) => {
    setDecks(decks.filter(d => d.id !== deckId));
    if (selectedDeck?.id === deckId) {
      setSelectedDeck(null);
    }
  };

  const handleAddCard = (deckId: string) => {
    const newCard: Flashcard = {
      id: `card-${Date.now()}`,
      front: "Question",
      back: "Answer",
      starred: false,
      mastery: 0
    };
    setDecks(decks.map(d => 
      d.id === deckId ? { ...d, cards: [...d.cards, newCard] } : d
    ));
  };

  const handleStartStudy = (deck: Deck) => {
    setSelectedDeck(deck);
    setStudyMode(true);
    setCurrentCardIndex(0);
    setShowBack(false);
  };

  const handleNextCard = () => {
    if (!selectedDeck) return;
    if (currentCardIndex < selectedDeck.cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setShowBack(false);
    } else {
      setStudyMode(false);
    }
  };

  const handlePrevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setShowBack(false);
    }
  };

  const toggleStar = (deckId: string, cardId: string) => {
    setDecks(decks.map(d => 
      d.id === deckId ? {
        ...d,
        cards: d.cards.map(c => 
          c.id === cardId ? { ...c, starred: !c.starred } : c
        )
      } : d
    ));
  };

  if (studyMode && selectedDeck) {
    const currentCard = selectedDeck.cards[currentCardIndex];
    return (
      <div className="fixed inset-0 bg-background z-50 flex flex-col">
        <div className="h-14 border-b border-border bg-card/50 backdrop-blur-lg flex items-center px-4 gap-4">
          <Button variant="ghost" size="sm" onClick={() => setStudyMode(false)}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Decks
          </Button>
          <div className="flex-1 text-center">
            <span className="font-semibold">{selectedDeck.name}</span>
            <span className="text-sm text-muted-foreground ml-2">
              {currentCardIndex + 1} / {selectedDeck.cards.length}
            </span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-8">
          <Card 
            className="w-full max-w-2xl aspect-[3/2] p-8 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setShowBack(!showBack)}
          >
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="text-sm text-muted-foreground mb-4">
                {showBack ? "Answer" : "Question"}
              </div>
              <p className="text-2xl font-medium">
                {showBack ? currentCard.back : currentCard.front}
              </p>
              {!showBack && (
                <p className="text-sm text-muted-foreground mt-4">
                  Click to reveal answer
                </p>
              )}
            </div>
          </Card>
        </div>

        <div className="h-20 border-t border-border bg-card/50 backdrop-blur-lg flex items-center justify-center gap-4 px-4">
          <Button
            variant="outline"
            onClick={handlePrevCard}
            disabled={currentCardIndex === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button onClick={() => setShowBack(!showBack)}>
            {showBack ? "Hide Answer" : "Show Answer"}
          </Button>
          <Button
            variant="outline"
            onClick={handleNextCard}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Grid3x3 className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Note Cards & Study Decks</DialogTitle>
          <DialogDescription>
            Create flashcards from your notes and study with spaced repetition
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="decks" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="decks">My Decks</TabsTrigger>
            <TabsTrigger value="create">Create from Notes</TabsTrigger>
          </TabsList>

          <TabsContent value="decks" className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                {decks.length} deck{decks.length !== 1 ? "s" : ""}
              </p>
              <Button size="sm" onClick={handleCreateDeck}>
                <Plus className="w-4 h-4 mr-2" />
                New Deck
              </Button>
            </div>

            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-3">
                {decks.map(deck => (
                  <Card key={deck.id} className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{deck.name}</h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>{deck.cards.length} cards</span>
                          {deck.lastStudied && (
                            <span>Last studied: {deck.lastStudied.toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleDeleteDeck(deck.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => handleStartStudy(deck)}
                        disabled={deck.cards.length === 0}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Study
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleAddCard(deck.id)}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Card
                      </Button>
                    </div>

                    {deck.cards.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-border">
                        <div className="text-xs text-muted-foreground mb-2">Preview:</div>
                        <div className="space-y-2">
                          {deck.cards.slice(0, 2).map(card => (
                            <div key={card.id} className="flex items-center gap-2 text-sm">
                              <button
                                onClick={() => toggleStar(deck.id, card.id)}
                                className="flex-shrink-0"
                              >
                                {card.starred ? (
                                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ) : (
                                  <StarOff className="w-4 h-4 text-muted-foreground" />
                                )}
                              </button>
                              <span className="truncate">{card.front}</span>
                            </div>
                          ))}
                          {deck.cards.length > 2 && (
                            <p className="text-xs text-muted-foreground">
                              +{deck.cards.length - 2} more cards
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="create" className="space-y-4">
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Create Cards from Selection</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Select content from your notes to automatically generate flashcards
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Deck Name</label>
                    <Input placeholder="Enter deck name..." />
                  </div>

                  <div className="p-4 border-2 border-dashed border-border rounded-lg text-center space-y-2">
                    <Grid3x3 className="w-8 h-8 mx-auto text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      No content selected
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Select text or images in your notes, then click here to add them as cards
                    </p>
                  </div>

                  <Button className="w-full" disabled>
                    <Plus className="w-4 h-4 mr-2" />
                    Generate Cards from Selection
                  </Button>
                </div>

                <Card className="p-4 bg-accent/10 border-accent/20">
                  <div className="flex items-start gap-3">
                    <Grid3x3 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div className="space-y-1 text-sm">
                      <p className="font-medium">AI-Assisted Card Generation (Coming Soon)</p>
                      <p className="text-muted-foreground">
                        Select a paragraph or section, and NoteSphere will automatically generate 
                        question-answer pairs for efficient studying.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}