'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from "@/components/header";
import { ScriptEditor } from "@/components/script-editor";
import { Chatbot } from "@/components/chatbot";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/session', {
          credentials: 'include',
        });
        if (!response.ok) {
          router.push('/signin');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        router.push('/signin');
      }
    };

    checkAuth();
  }, [router]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200 text-amber-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://www.bloopanimation.com/wp-content/uploads/2018/05/making-a-film-yourself.jpg"
            alt="Hero Image"
            className="w-full h-full object-cover opacity-20"
          />
          {/* Light Coffee Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-100/60 to-amber-200"></div>
        </div>

        {/* Grid Background - Coffee themed */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,69,19,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(139,69,19,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

        {/* Content */}
        <div className="relative w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
          {/* Coffee/Beige Card */}
          <div className="backdrop-blur-xl bg-white/70 border border-amber-200/60 rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl max-w-4xl w-full text-center relative overflow-hidden">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-amber-200/80 border border-amber-300/60 mb-4 sm:mb-6 relative z-10">
              <div className="w-2 h-2 rounded-full bg-amber-600 animate-pulse"></div>
              <span className="text-xs sm:text-sm font-medium text-amber-800">Gemini-Powered Screenwriting</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 bg-clip-text text-transparent leading-tight relative z-10">
              CineMat AI
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl md:text-2xl text-amber-700 mb-6 sm:mb-8 max-w-2xl mx-auto relative z-10 px-4">
              Transform your ideas into cinematic stories with the power of Opal
            </p>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs sm:text-sm text-amber-600 font-medium">Scroll to explore</span>
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>

        {/* Floating Orbs - Coffee tones */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-amber-300/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-amber-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </section>

      {/* Main Content */}
      <main className="relative z-10 p-4 sm:p-6 md:p-8 lg:p-12 xl:p-16">
        <div className="max-w-7xl mx-auto">
          {/* AI Tools Section */}
          <section className="mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 lg:mb-12 text-center text-amber-900">Our AI Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="backdrop-blur-xl bg-white/70 border border-amber-200/60 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-amber-800">StoryBoard AI - Storyboarding & Pre-Visualization</h3>
                <p className="text-sm sm:text-base text-amber-700 leading-relaxed">
                  Build tools that help filmmakers plan scenes before shooting.
                  <br /><br />
                  <strong>Examples:</strong>
                  <br />• AI-generated storyboards from scripts
                  <br />• Scene visualization tools
                  <br />• Shot planning, camera angle previews
                  <br />• Digital rehearsals for actors or directors
                  <br /><br />
                  <strong>Goal:</strong> Help creators see the film before they shoot it.
                </p>
              </div>
              <div className="backdrop-blur-xl bg-white/70 border border-amber-200/60 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-amber-800">Budget Pilot - Budgeting & Cost Planning</h3>
                <p className="text-sm sm:text-base text-amber-700 leading-relaxed">
                  Films fail when budgets go out of control. Fix that.
                  <br /><br />
                  <strong>Examples:</strong>
                  <br />• Script-to-budget estimators
                  <br />• Cost breakdown tools for scenes
                  <br />• Budget tracking dashboards
                  <br />• Predictive cost overruns using AI
                  <br /><br />
                  <strong>Goal:</strong> Help filmmakers save money and avoid surprises.
                </p>
              </div>
              <div className="backdrop-blur-xl bg-white/70 border border-amber-200/60 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 md:col-span-2 lg:col-span-1">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-amber-800">EcoProPlanner - Sustainability in Filmmaking</h3>
                <p className="text-sm sm:text-base text-amber-700 leading-relaxed">
                  Make film production smarter and greener.
                  <br /><br />
                  <strong>Examples:</strong>
                  <br />• Tools to reduce waste on set
                  <br />• Energy usage tracking
                  <br />• Sustainable production planning
                  <br />• Carbon footprint calculators for shoots
                  <br /><br />
                  <strong>Goal:</strong> Make filmmaking efficient, responsible, and future-ready.
                </p>
              </div>
            </div>
          </section>

          <section id="script-editor" className="mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 lg:mb-12 text-center text-amber-900">Script Editor</h2>
            <div className="backdrop-blur-xl bg-white/70 border border-amber-200/60 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-lg">
              <ScriptEditor />
            </div>
          </section>
        </div>
      </main>
      <Chatbot />
    </div>
  );
}