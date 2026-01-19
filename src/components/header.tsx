"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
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
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ExternalLink } from "lucide-react";

// Constants
const NAV_LINKS = [
  { href: "/", label: "Home", external: false },
  { href: "#script-editor", label: "Script Editor", external: false },
  {
    href: "https://opal.google.com/?flow=drive:/18IQqUlWT36THB4qKQARPxoWbW7smWvHJ&shared&mode=app",
    label: "StoryBoard AI",
    external: true
  },
  {
    href: "https://opal.google.com/?flow=drive:/1iDpWzHDqpdoLtRcbmQyZKmIorJGlnrt-&shared&mode=app",
    label: "Budget Pilot",
    external: true
  },
] as const;

const HELP_STEPS = [
  {
    title: "Step 1: Access the Website",
    content: "Open your browser and navigate to the CineMat AI website.",
  },
  {
    title: "Step 2: Enter Your Idea or Script",
    content: (
      <>
        <ol className="space-y-2">
          <li>
            <strong>Find the text box</strong> in the center of the page labeled "Your Script or Idea"
          </li>
          <li>
            <strong>Type or paste</strong> your content:
            <ul className="mt-2 space-y-1 pl-4">
              <li>
                For new ideas: Enter a brief concept (e.g., "A detective discovers a secret about their own past while solving a case")
              </li>
              <li>For existing scripts: Paste your full script (200+ characters)</li>
            </ul>
          </li>
        </ol>
      </>
    ),
  },
  {
    title: "Step 3: Customize Your Output (Optional)",
    content: (
      <>
        <p>Use the dropdown menus to refine your script:</p>
        <ul className="space-y-1 pl-4">
          <li><strong>Tone</strong>: Choose Formal, Informal, Humorous, Dramatic, or Witty</li>
          <li><strong>Style</strong>: Select Narrative, Descriptive, Persuasive, or Expository</li>
          <li><strong>Length</strong>: Pick Short, Medium, or Long</li>
        </ul>
      </>
    ),
  },
  {
    title: "Step 4: Generate or Refine",
    content: (
      <>
        <p>Click the <strong>"Generate / Refine"</strong> button (wand icon) to process your input:</p>
        <ul className="space-y-1 pl-4">
          <li>Short prompts (&lt;200 characters) → AI generates a complete script</li>
          <li>Longer scripts → AI refines and improves your existing content</li>
        </ul>
      </>
    ),
  },
  {
    title: "Step 5: Review and Copy",
    content: (
      <ol className="space-y-1 pl-4">
        <li>View your AI-generated script in the <strong>"AI Preview"</strong> section</li>
        <li>Click the <strong>"Copy"</strong> button to save the script to your clipboard</li>
      </ol>
    ),
  },
  {
    title: "Step 6: Create Storyboards",
    content: (
      <ol className="space-y-1 pl-4">
        <li>Click the <strong>"StoryBoard AI"</strong> button in the top-right corner</li>
        <li>This opens a new window/tab with Opal Dashboard</li>
        <li>Click <strong>"Start"</strong></li>
        <li><strong>Paste</strong> your copied script into the text field</li>
        <li>Click <strong>"Send"</strong> or press <strong>Enter</strong></li>
      </ol>
    ),
  },
  {
    title: "Step 7: Enjoy Your Cinematic Story",
    content: (
      <>
        <p>Opal Dashboard will generate complete cinematic scenes with:</p>
        <ul className="space-y-1 pl-4">
          <li>Professional storyboard layouts</li>
          <li>Scene-by-scene descriptions</li>
          <li>Visual representations</li>
          <li>Play-like formatting</li>
        </ul>
      </>
    ),
  },
  {
    title: "Step 8: Download Your Script (Optional)",
    content: "Back on CineMat AI, click <strong>'Download Script'</strong> to save as a text file.",
  },
];

const HelpContent = () => (
  <div className="prose prose-sm max-w-none space-y-8">
    {HELP_STEPS.map((step, index) => (
      <div key={index} className="space-y-2">
        <h2 className="text-lg font-semibold mb-2">{step.title}</h2>
        <div className="text-amber-900/80">{step.content}</div>
      </div>
    ))}
    
    <div className="space-y-2">
      <h2 className="text-lg font-semibold mb-2">Tips for Best Results</h2>
      <ul className="space-y-1 pl-4">
        <li><strong>For new ideas</strong>: Be descriptive but concise in your prompts</li>
        <li><strong>For refinements</strong>: Use different tone/style combinations to explore variations</li>
        <li><strong>Save time</strong>: Use the Medium length for balanced, detailed scripts</li>
        <li><strong>Troubleshooting</strong>: If you encounter issues, check your internet connection and try again</li>
      </ul>
    </div>

    <div className="pt-4 border-t border-amber-100">
      <p className="text-sm text-amber-600">
        The entire process takes just minutes—from idea to complete cinematic storyboard!
      </p>
    </div>
  </div>
);

const NavLink = ({
  href,
  label,
  external = false,
  isActive = false,
  onClick
}: {
  href: string;
  label: string;
  external?: boolean;
  isActive?: boolean;
  onClick?: () => void;
}) => {
  const baseStyles = 'text-sm font-medium transition-colors duration-200 relative';
  const textStyles = isActive ? 'text-amber-700' : 'text-amber-900 hover:text-amber-700';
  const underlineStyles = 'absolute -bottom-1 left-0 h-0.5 bg-amber-600 transition-all duration-200 w-0 hover:w-full';

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseStyles} ${textStyles} inline-flex items-center gap-1`}
        onClick={onClick}
      >
        {label}
        <ExternalLink className="h-3 w-3" />
        <span className={underlineStyles}></span>
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`${baseStyles} ${textStyles} inline-block`}
      onClick={onClick}
    >
      {label}
      <span className={underlineStyles}></span>
    </Link>
  );
};

export function Header() {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  const checkAuthStatus = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/auth/session', {
        credentials: 'include',
      });
      setIsAuthenticated(response.ok);
    } catch (error) {
      console.error('Auth check failed:', error);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus, pathname]);

  const handleSignOut = useCallback(async () => {
    try {
      await fetch('/api/auth/signout', { 
        method: 'POST',
        credentials: 'include',
      });
      setIsAuthenticated(false);
      window.location.href = '/';
    } catch (error) {
      console.error('Error signing out:', error);
    }
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const openHelpFromMobile = useCallback(() => {
    closeMobileMenu();
    setIsHelpOpen(true);
  }, [closeMobileMenu]);

  const mobileNavLinks = useMemo(() =>
    NAV_LINKS.map(link => ({
      ...link,
      onClick: link.external ? undefined : closeMobileMenu
    })),
    [closeMobileMenu]
  );

  return (
    <header 
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-200/50 shadow-sm supports-[backdrop-filter]:bg-white/80"
      role="banner"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center" aria-label="CineMat AI">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav 
            className="hidden lg:flex items-center space-x-8" 
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                href={link.href}
                label={link.label}
                external={link.external}
                isActive={!link.external && pathname === link.href}
              />
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* Help Dialog */}
            <Dialog open={isHelpOpen} onOpenChange={setIsHelpOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-amber-900 hover:bg-amber-100 hover:text-amber-700 transition-colors duration-200 hidden sm:flex"
                  aria-label="Open help guide"
                >
                  How to Use
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh]">
                <DialogHeader>
                  <DialogTitle className="text-xl">How to Use CineMat AI</DialogTitle>
                  <DialogDescription>
                    A step-by-step guide to creating cinematic scripts with AI.
                  </DialogDescription>
                </DialogHeader>
                <ScrollArea className="h-[60vh] pr-4">
                  <HelpContent />
                </ScrollArea>
              </DialogContent>
            </Dialog>

            {/* Auth Button */}
            {!isLoading && (
              isAuthenticated ? (
                <Button
                  onClick={handleSignOut}
                  variant="outline"
                  size="sm"
                  className="border-amber-300 text-amber-900 hover:bg-amber-50 hover:border-amber-400 transition-colors duration-200"
                  aria-label="Sign out"
                >
                  Sign Out
                </Button>
              ) : (
                <div 
                  id="google-signin-button" 
                  className="flex items-center" 
                  role="button" 
                  aria-label="Sign in with Google"
                />
              )
            )}

            {/* Mobile Menu Button */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="lg:hidden text-amber-900 hover:bg-amber-100 transition-colors duration-200"
                  aria-label="Open mobile menu"
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                className="w-[300px] bg-white/95 backdrop-blur-md p-0 supports-[backdrop-filter]:bg-white/80"
                aria-label="Mobile menu"
              >
                <div className="p-6 border-b border-amber-100">
                  <DialogTitle className="text-lg font-semibold text-amber-900">Menu</DialogTitle>
                </div>
                <div className="flex flex-col space-y-6 p-6 overflow-y-auto">
                  <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
                    {mobileNavLinks.map((link) => (
                      <NavLink
                        key={link.label}
                        href={link.href}
                        label={link.label}
                        external={link.external}
                        isActive={!link.external && pathname === link.href}
                        onClick={link.onClick}
                      />
                    ))}
                  </nav>

                  {/* Mobile Help Button */}
                  <Button
                    variant="ghost"
                    className="justify-start text-amber-900 hover:bg-amber-100 transition-colors duration-200"
                    onClick={openHelpFromMobile}
                    aria-label="Open help guide"
                  >
                    How to Use
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}