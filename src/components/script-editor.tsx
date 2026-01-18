"use client";

import { useState, useEffect, useCallback } from "react";
import { generateScript } from "@/ai/ai-script-generation";
import { refineScriptTone } from "@/ai/flows/tone-refinement";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { 
  Copy, 
  Download, 
  Loader2, 
  Wand2, 
  Sparkles, 
  Zap,
  Clock,
  Type,
  Volume2,
  FileText
} from "lucide-react";

const EXAMPLE_PRESETS = [
  { 
    id: "mystery", 
    name: "Mystery", 
    content: "A detective discovers a secret about their own past while solving a case that connects to a larger conspiracy within the police department.",
    icon: "🕵️"
  },
  { 
    id: "scifi", 
    name: "Sci-Fi", 
    content: "In a future where memories can be traded as currency, a memory broker discovers a classified memory that reveals humanity's true origins.",
    icon: "🚀"
  },
  { 
    id: "romance", 
    name: "Romance", 
    content: "Two rival pastry chefs are forced to collaborate for a prestigious competition, but their professional rivalry masks a growing attraction.",
    icon: "💖"
  },
  { 
    id: "fantasy", 
    name: "Fantasy", 
    content: "A librarian discovers an ancient book that contains spells capable of rewriting reality, but using it comes with dangerous consequences.",
    icon: "📖"
  },
];

export function ScriptEditor() {
  const [script, setScript] = useState<string>("");
  const [tone, setTone] = useState<string>("dramatic");
  const [style, setStyle] = useState<string>("narrative");
  const [length, setLength] = useState<string>("medium");
  const [generatedScript, setGeneratedScript] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [charCount, setCharCount] = useState<number>(0);
  const [wordCount, setWordCount] = useState<number>(0);
  const { toast } = useToast();

  // Calculate character and word counts
  useEffect(() => {
    setCharCount(script.length);
    setWordCount(script.trim() ? script.trim().split(/\s+/).length : 0);
  }, [script]);

  // Hotkey support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !isLoading) {
        e.preventDefault();
        handleGenerateOrRefine();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [script, tone, style, length, isLoading]);

  const handlePresetSelect = useCallback((content: string) => {
    setScript(content);
    toast({
      title: "Preset loaded",
      description: "Feel free to modify the idea as you like!",
    });
  }, [toast]);

  const handleGenerateOrRefine = async () => {
    if (!script.trim()) {
      toast({
        title: "Input is empty",
        description: "Please enter a script or an idea to get started.",
        variant: "destructive",
      });
      return;
    }

    if (script.trim().length < 10) {
      toast({
        title: "More details needed",
        description: "Please provide a more detailed idea for better results.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setGeneratedScript("");

    try {
      let resultScript = "";
      const isShortPrompt = script.length < 200;
      
      if (isShortPrompt) {
        const result = await generateScript({ 
          prompt: script, 
          tone, 
          style, 
          length 
        });
        resultScript = result.script;
      } else {
        const result = await refineScriptTone({ 
          script, 
          tone, 
          style, 
          length 
        });
        resultScript = result.refinedScript;
      }

      setGeneratedScript(resultScript);
      
      // Success toast
      toast({
        title: isShortPrompt ? "Script Generated!" : "Script Refined!",
        description: `Your ${isShortPrompt ? "new" : "refined"} script is ready.`,
        className: "border-green-500/50 bg-green-50 dark:bg-green-950/30",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "An error occurred",
        description: "Failed to generate or refine the script. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleExport = () => {
    const content = generatedScript || script;
    if (!content.trim()) {
      toast({
        title: 'Nothing to export',
        description: 'There is no script to export.',
        variant: 'destructive',
      });
      return;
    }
    
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `cinemat-script-${timestamp}.txt`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: 'Script exported',
      description: `Downloaded as ${filename}`,
    });
  };

  const handleCopy = async () => {
    const content = generatedScript || script;
    if (!content.trim()) {
      toast({
        title: 'Nothing to copy',
        description: 'There is no script to copy.',
        variant: 'destructive',
      });
      return;
    }
    
    try {
      await navigator.clipboard.writeText(content);
      toast({
        title: 'Copied to clipboard',
        description: 'The script has been copied to your clipboard.',
      });
    } catch (error) {
      toast({
        title: 'Failed to copy',
        description: 'Unable to copy the script to clipboard.',
        variant: 'destructive',
      });
    }
  };

  const clearScript = () => {
    setScript("");
    setGeneratedScript("");
    toast({
      title: "Cleared",
      description: "Ready for a new idea!",
    });
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 animate-fade-in">
      {/* Left Column - Input & Output */}
      <div className="flex flex-col gap-8 lg:col-span-2">
        {/* Input Card */}
        <Card className="border-2 border-transparent hover:border-primary/10 transition-colors duration-300">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <FileText className="w-6 h-6 text-primary" />
                  Your Script or Idea
                </CardTitle>
                <CardDescription className="mt-2">
                  Write your script here, or start with a simple concept. 
                  {script.length < 200 && " Our AI will expand it into a complete script."}
                </CardDescription>
              </div>
              {script.trim() && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearScript}
                  className="text-muted-foreground hover:text-destructive"
                >
                  Clear
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <Textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="Start typing your idea or paste an existing script..."
              className="min-h-[14rem] font-mono text-base resize-y transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              aria-label="Script or Idea Input"
            />
            <div className="flex items-center justify-between mt-4 text-sm">
              <div className="flex gap-4">
                <span className="text-muted-foreground">
                  {charCount} {charCount === 1 ? 'character' : 'characters'}
                </span>
                <span className="text-muted-foreground">
                  {wordCount} {wordCount === 1 ? 'word' : 'words'}
                </span>
              </div>
              {script.length < 50 && script.length > 0 && (
                <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-200">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Add more details
                </Badge>
              )}
            </div>
          </CardContent>
          <CardFooter className="pt-4 border-t">
            <div className="w-full">
              <Label className="mb-3 block">Quick Start Ideas</Label>
              <div className="flex flex-wrap gap-2">
                {EXAMPLE_PRESETS.map((preset) => (
                  <Button
                    key={preset.id}
                    variant="outline"
                    size="sm"
                    onClick={() => handlePresetSelect(preset.content)}
                    className="flex items-center gap-2 hover:scale-[1.02] transition-transform"
                  >
                    <span>{preset.icon}</span>
                    {preset.name}
                  </Button>
                ))}
              </div>
            </div>
          </CardFooter>
        </Card>

        {/* Output Card */}
        <Card className="border-2 border-transparent hover:border-primary/10 transition-colors duration-300">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Sparkles className="w-6 h-6 text-primary" />
                  AI Preview
                </CardTitle>
                <CardDescription>
                  {generatedScript 
                    ? "Your AI-generated masterpiece awaits!" 
                    : "Watch the magic unfold here."
                  }
                </CardDescription>
              </div>
              <div className="flex gap-2">
                {generatedScript && (
                  <Button 
                    onClick={handleCopy} 
                    variant="outline" 
                    size="sm"
                    className="gap-2 hover:bg-green-50 dark:hover:bg-green-950/20"
                  >
                    <Copy className="w-4 h-4" />
                    Copy
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div
              className={`min-h-[18rem] w-full max-w-none rounded-lg border bg-gradient-to-b from-background to-muted/30 p-6 font-mono text-base transition-all duration-300 ${
                generatedScript ? 'shadow-lg shadow-primary/5' : ''
              }`}
              aria-live="polite"
            >
              {isLoading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="flex items-center gap-4">
                    <div className="h-3 bg-muted rounded w-1/4"></div>
                    <div className="h-3 bg-muted rounded w-1/6"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-3 bg-muted rounded"></div>
                    <div className="h-3 bg-muted rounded"></div>
                    <div className="h-3 bg-muted rounded w-5/6"></div>
                    <div className="h-3 bg-muted rounded"></div>
                    <div className="h-3 bg-muted rounded w-2/3"></div>
                  </div>
                  <div className="flex items-center gap-2 mt-8">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">
                      {script.length < 200 ? "Crafting your script..." : "Refining your masterpiece..."}
                    </span>
                  </div>
                </div>
              ) : generatedScript ? (
                <div className="animate-fade-in">
                  <pre className="m-0 whitespace-pre-wrap bg-transparent p-0 text-foreground/90 leading-relaxed">
                    {generatedScript}
                  </pre>
                  <div className="mt-6 pt-4 border-t flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-green-500" />
                        <span>AI Generated</span>
                      </div>
                      <span>•</span>
                      <span>{generatedScript.split(' ').length} words</span>
                    </div>
                    <Badge variant="secondary" className="font-normal">
                      {script.length < 200 ? "Generated" : "Refined"}
                    </Badge>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Wand2 className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-medium text-lg mb-2">Ready for Magic</h3>
                  <p className="text-muted-foreground max-w-sm">
                    Enter your idea above and click "Generate / Refine" to see your script come to life.
                  </p>
                  <div className="mt-4 text-xs text-muted-foreground flex items-center gap-2">
                    <kbd className="px-2 py-1 bg-muted rounded">Ctrl/Cmd</kbd>
                    <span>+</span>
                    <kbd className="px-2 py-1 bg-muted rounded">Enter</kbd>
                    <span>to generate</span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column - Controls & Export */}
      <div className="flex flex-col gap-8">
        {/* Customization Card */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Zap className="w-5 h-5 text-primary" />
              Customize Output
            </CardTitle>
            <CardDescription>
              Fine-tune the AI's creative process
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Tone Selection */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-muted-foreground" />
                <Label htmlFor="tone" className="font-medium">Tone</Label>
              </div>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger id="tone" className="w-full">
                  <SelectValue placeholder="Select tone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="formal" className="flex items-center gap-2">
                    <span>🎯</span> Formal
                  </SelectItem>
                  <SelectItem value="informal" className="flex items-center gap-2">
                    <span>😊</span> Informal
                  </SelectItem>
                  <SelectItem value="humorous" className="flex items-center gap-2">
                    <span>😂</span> Humorous
                  </SelectItem>
                  <SelectItem value="dramatic" className="flex items-center gap-2">
                    <span>🎭</span> Dramatic
                  </SelectItem>
                  <SelectItem value="witty" className="flex items-center gap-2">
                    <span>💡</span> Witty
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Style Selection */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-muted-foreground" />
                <Label htmlFor="style" className="font-medium">Style</Label>
              </div>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger id="style" className="w-full">
                  <SelectValue placeholder="Select style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="narrative">Narrative</SelectItem>
                  <SelectItem value="descriptive">Descriptive</SelectItem>
                  <SelectItem value="persuasive">Persuasive</SelectItem>
                  <SelectItem value="expository">Expository</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Length Selection */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <Label htmlFor="length" className="font-medium">Length</Label>
              </div>
              <Select value={length} onValueChange={setLength}>
                <SelectTrigger id="length" className="w-full">
                  <SelectValue placeholder="Select length" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Short (1-2 pages)</SelectItem>
                  <SelectItem value="medium">Medium (3-5 pages)</SelectItem>
                  <SelectItem value="long">Long (6+ pages)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Action Button */}
            <Button
              onClick={handleGenerateOrRefine}
              disabled={isLoading || !script.trim()}
              className="w-full mt-6 group transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Working Magic...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  {script.length < 200 ? "Generate Script" : "Refine Script"}
                </>
              )}
            </Button>

            {/* Hint */}
            <div className="text-xs text-muted-foreground text-center pt-2">
              {script.length < 200 
                ? "Short ideas will be expanded into complete scripts"
                : "Longer scripts will be refined with your selected settings"
              }
            </div>
          </CardContent>
        </Card>

        {/* Export Card */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Download className="w-5 h-5 text-primary" />
              Export & Share
            </CardTitle>
            <CardDescription>Save your creation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={handleCopy} 
              variant="outline" 
              className="w-full justify-start gap-3 hover:bg-blue-50 dark:hover:bg-blue-950/20"
              disabled={!script.trim() && !generatedScript}
            >
              <Copy className="w-4 h-4" />
              <div className="text-left">
                <div className="font-medium">Copy to Clipboard</div>
                <div className="text-xs text-muted-foreground">Quick paste anywhere</div>
              </div>
            </Button>
            
            <Button 
              onClick={handleExport} 
              variant="secondary" 
              className="w-full justify-start gap-3 hover:scale-[1.02] transition-transform"
              disabled={!script.trim() && !generatedScript}
            >
              <FileText className="w-4 h-4" />
              <div className="text-left">
                <div className="font-medium">Download Script</div>
                <div className="text-xs text-muted-foreground">Save as .txt file</div>
              </div>
            </Button>

            {/* Stats */}
            {(script.trim() || generatedScript) && (
              <div className="pt-4 mt-4 border-t space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Characters:</span>
                  <span className="font-medium">{charCount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Words:</span>
                  <span className="font-medium">{wordCount}</span>
                </div>
                {generatedScript && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Generated:</span>
                    <Badge variant="outline" className="font-normal">
                      {generatedScript.split(' ').length} words
                    </Badge>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}