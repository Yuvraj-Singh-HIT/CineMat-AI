"use client";

import { useState, memo } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";

const HelpContent = () => (
  <div className="prose prose-sm max-w-none space-y-8">
    <div className="space-y-2">
      <h2 className="mb-2">Step 1: Access the Website</h2>
      <p>Open your browser and navigate to the CineMat AI website.</p>
    </div>
    
    <div className="space-y-2">
      <h2 className="mb-2">Step 2: Enter Your Idea or Script</h2>
      <ol className="space-y-2">
        <li><strong>Find the text box</strong> in the center of the page labeled "Your Script or Idea"</li>
        <li><strong>Type or paste</strong> your content:
          <ul className="mt-2 space-y-1 pl-4">
            <li>For new ideas: Enter a brief concept (e.g., "A detective discovers a secret about their own past while solving a case")</li>
            <li>For existing scripts: Paste your full script (200+ characters)</li>
          </ul>
        </li>
      </ol>
    </div>

    <div className="space-y-2">
      <h2 className="mb-2">Step 3: Customize Your Output (Optional)</h2>
      <p>Use the dropdown menus to refine your script:</p>
      <ul className="space-y-1 pl-4">
        <li><strong>Tone</strong>: Choose Formal, Informal, Humorous, Dramatic, or Witty</li>
        <li><strong>Style</strong>: Select Narrative, Descriptive, Persuasive, or Expository</li>
        <li><strong>Length</strong>: Pick Short, Medium, or Long</li>
      </ul>
    </div>

    <div className="space-y-2">
      <h2 className="mb-2">Step 4: Generate or Refine</h2>
      <p>Click the <strong>"Generate / Refine"</strong> button (wand icon) to process your input:</p>
      <ul className="space-y-1 pl-4">
        <li>Short prompts (&lt;200 characters) → AI generates a complete script</li>
        <li>Longer scripts → AI refines and improves your existing content</li>
      </ul>
    </div>

    <div className="space-y-2">
      <h2 className="mb-2">Step 5: Review and Copy</h2>
      <ol className="space-y-1 pl-4">
        <li>View your AI-generated script in the <strong>"AI Preview"</strong> section</li>
        <li>Click the <strong>"Copy"</strong> button to save the script to your clipboard</li>
      </ol>
    </div>

    <div className="space-y-2">
      <h2 className="mb-2">Step 6: Create Storyboards</h2>
      <ol className="space-y-1 pl-4">
        <li>Click the <strong>"StoryBoard AI"</strong> button in the top-right corner</li>
        <li>This opens a new window/tab with Opal Dashboard</li>
        <li>Click <strong>"Start"</strong></li>
        <li><strong>Paste</strong> your copied script into the text field</li>
        <li>Click <strong>"Send"</strong> or press <strong>Enter</strong></li>
      </ol>
    </div>

    <div className="space-y-2">
      <h2 className="mb-2">Step 7: Enjoy Your Cinematic Story</h2>
      <p>Opal Dashboard will generate complete cinematic scenes with:</p>
      <ul className="space-y-1 pl-4">
        <li>Professional storyboard layouts</li>
        <li>Scene-by-scene descriptions</li>
        <li>Visual representations</li>
        <li>Play-like formatting</li>
      </ul>
    </div>

    <div className="space-y-2">
      <h2 className="mb-2">Step 8: Download Your Script (Optional)</h2>
      <p>Back on CineMat AI, click <strong>"Download Script"</strong> to save as a text file.</p>
    </div>

    <div className="space-y-2">
      <h2 className="mb-2">Tips for Best Results</h2>
      <ul className="space-y-1 pl-4">
        <li><strong>For new ideas</strong>: Be descriptive but concise in your prompts</li>
        <li><strong>For refinements</strong>: Use different tone/style combinations to explore variations</li>
        <li><strong>Save time</strong>: Use the Medium length for balanced, detailed scripts</li>
        <li><strong>Troubleshooting</strong>: If you encounter issues, check your internet connection and try again</li>
      </ul>
    </div>

    <div className="pt-2">
      <p className="text-sm text-muted-foreground">The entire process takes just minutes—from idea to complete cinematic storyboard!</p>
    </div>
  </div>
);

const MemoizedHelpContent = memo(HelpContent);

export function Header() {
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  return (
    <header className="flex items-center justify-between border-b p-4">
      <Logo />
      <div className="flex gap-2">
        <Dialog open={isHelpOpen} onOpenChange={setIsHelpOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
              How to Use
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh]">
            <DialogHeader>
              <DialogTitle>How to Use CineMat AI</DialogTitle>
              <DialogDescription>
                A step-by-step guide to creating cinematic scripts with AI.
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="h-[60vh] pr-4">
              <MemoizedHelpContent />
            </ScrollArea>
          </DialogContent>
        </Dialog>
        
        <Button asChild variant="secondary">
          <Link 
            href="https://opal.google/?flow=drive:/18IQqUlWT36THB4qKQARPxoWbW7smWvHJ&shared&mode=app" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <span>StoryBoard AI</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}