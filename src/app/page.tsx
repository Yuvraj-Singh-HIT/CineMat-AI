import { Header } from "@/components/header";
import { ScriptEditor } from "@/components/script-editor";
import { Chatbot } from "@/components/chatbot";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200 text-amber-900">
      <Header />
      <div className="container mx-auto p-4">
        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8">
          <a href="#script-editor" className="px-4 py-2 bg-amber-200 rounded-lg font-medium hover:bg-amber-300 transition-colors">Script Editor</a>
          <a href="https://opal.google/?flow=drive:/18IQqUlWT36THB4qKQARPxoWbW7smWvHJ&shared&mode=app" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-amber-200 rounded-lg font-medium hover:bg-amber-300 transition-colors">StoryBoard AI</a>
          <a href="https://opal.google/?flow=drive:/1iDpWzHDqpdoLtRcbmQyZKmIorJGlnrt-&shared&mode=app" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-amber-200 rounded-lg font-medium hover:bg-amber-300 transition-colors">Budget Pilot</a>
          <a href="https://opal.google/?flow=drive:/1w-xIy8XLBECaOcZ4JBgU2iSvDMYjcgUw&shared&mode=app" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-amber-200 rounded-lg font-medium hover:bg-amber-300 transition-colors">EcoProPlanner</a>
        </div>
      </div>
      
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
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
        <div className="relative h-full flex flex-col items-center justify-center px-4">
          {/* Coffee/Beige Card */}
          <div className="backdrop-blur-xl bg-white/70 border border-amber-200/60 rounded-3xl p-12 shadow-2xl max-w-4xl w-full text-center relative overflow-hidden">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-200/80 border border-amber-300/60 mb-6 relative z-10">
              <div className="w-2 h-2 rounded-full bg-amber-600 animate-pulse"></div>
              <span className="text-sm font-medium text-amber-800">Gemini-Powered Screenwriting</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 bg-clip-text text-transparent leading-tight relative z-10">
              CineMat AI
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-amber-700 mb-8 max-w-2xl mx-auto relative z-10">
              Transform your ideas into cinematic stories with the power of Opal
            </p>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm text-amber-600 font-medium">Scroll to explore</span>
              <svg className="w-6 h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>

        {/* Floating Orbs - Coffee tones */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-300/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </section>

      {/* Main Content */}
      <main className="relative z-10 p-4 sm:p-6 md:p-8 lg:p-12">
        <div className="max-w-7xl mx-auto">
          {/* AI Tools Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Our AI Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="backdrop-blur-xl bg-white/70 border border-amber-200/60 rounded-3xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 text-amber-800">StoryBoard AI - Storyboarding & Pre-Visualization</h3>
                <p className="text-amber-700">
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
              <div className="backdrop-blur-xl bg-white/70 border border-amber-200/60 rounded-3xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 text-amber-800">Budget Pilot - Budgeting & Cost Planning</h3>
                <p className="text-amber-700">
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
              <div className="backdrop-blur-xl bg-white/70 border border-amber-200/60 rounded-3xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-4 text-amber-800">EcoProPlanner - Sustainability in Filmmaking</h3>
                <p className="text-amber-700">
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

          <section id="script-editor" className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Script Editor</h2>
            <ScriptEditor />
          </section>

        </div>
      </main>
      <Chatbot />
    </div>
  );
}