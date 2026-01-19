# 🎬 CineMat AI

<div align="center">

![CineMat AI Banner](https://img.shields.io/badge/CineMat-AI%20Powered%20Filmmaking-FF6B6B?style=for-the-badge&logo=film&logoColor=white)

**Build the invisible layer of storytelling**

[![Next.js](https://img.shields.io/badge/Next.js-15.5.9-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.1-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Genkit AI](https://img.shields.io/badge/Genkit-1.20.0-FF6F00?style=flat-square&logo=google)](https://firebase.google.com/docs/genkit)
[![Google Gemini](https://img.shields.io/badge/Gemini-AI-4285F4?style=flat-square&logo=google)](https://ai.google.dev/)

</div>

---

## 📖 About The Project

**CineMat AI** is a premier AI-powered screenwriting and filmmaking assistant platform, created for the **CineCode Hackathon by Storyvord**. We're building the software, workflows, and intelligent systems that power pre-visualization, production logic, and creative collaboration.

Today, films are engineered long before the cameras roll. CineMat AI is your all-in-one solution for taking stories from concept to pre-production, leveraging cutting-edge Google Gemini AI to streamline the creative process.

---

## ✨ Key Features

### 🎨 **Storyboarding & Pre-Visualization**
```mermaid
graph LR
    A[Script Input] --> B[AI Analysis]
    B --> C[Scene Breakdown]
    C --> D[Visual Storyboards]
    D --> E[Shot Planning]
    E --> F[Camera Angles]
    F --> G[Digital Rehearsal]
    
    style A fill:#FF6B6B
    style D fill:#4ECDC4
    style G fill:#95E1D3
```

- **AI-Generated Storyboards** - Transform scripts into visual scenes automatically
- **Shot Planning Tools** - Plan camera angles and movements
- **Scene Visualization** - See your film before you shoot it
- **Digital Rehearsals** - Virtual walkthroughs for directors and actors

### 💰 **Budgeting & Cost Planning**
```mermaid
pie title Budget Breakdown
    "Production" : 45
    "Post-Production" : 25
    "Cast & Crew" : 20
    "Equipment" : 10
```

- **Script-to-Budget Estimator** - AI analyzes scripts for cost predictions
- **Real-time Cost Tracking** - Dashboard for expense monitoring
- **Predictive Analytics** - Avoid budget overruns before they happen
- **Detailed Breakdowns** - Scene-by-scene cost analysis

### 🤖 **AI-Powered Script Generation**
- Multiple genre templates (Mystery, Sci-Fi, Drama, etc.)
- Customizable script length and style
- Tone refinement and adaptation
- Industry-standard formatting

### 🎯 **Intelligent Assistant Features**
- Context-aware script suggestions
- Plot hole detection
- Character development guidance
- Story arc analysis
- Dialogue optimization

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[Next.js 15 App Router]
        B[React 19 Components]
        C[Tailwind CSS + Radix UI]
    end
    
    subgraph "AI Layer"
        D[Genkit AI Engine]
        E[Google Gemini AI]
        F[Custom Models]
    end
    
    subgraph "Backend Layer"
        G[Authentication]
        H[Cloud Storage]
        I[API Routes]
    end
    
    subgraph "Features"
        J[Script Editor]
        K[Storyboard Generator]
        L[Budget Planner]
        M[Chatbot Assistant]
    end
    
    A --> B
    B --> C
    B --> D
    D --> E
    D --> F
    B --> G
    G --> H
    A --> I
    
    D --> J
    D --> K
    D --> L
    D --> M
    
    style A fill:#000000,color:#fff
    style D fill:#FF6F00,color:#fff
    style E fill:#4285F4,color:#fff
```

---

## 🚀 Tech Stack

<table>
<tr>
<td width="50%">

### Frontend
- **Framework:** Next.js 15.5.9 with App Router
- **UI Library:** React 19.2.1
- **Styling:** Tailwind CSS 4.1.18
- **Components:** Radix UI
- **Animations:** Framer Motion 12.27.0
- **Type Safety:** TypeScript 5.x

</td>
<td width="50%">

### Backend & AI
- **AI Engine:** Genkit 1.20.0
- **AI Model:** Google Gemini
- **Authentication:** Secure Auth System
- **Forms:** React Hook Form + Zod
- **Data Viz:** Recharts 2.15.1
- **Icons:** Lucide React 0.475.0

</td>
</tr>
</table>

---

## 📊 Workflow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Gemini AI
    participant Storage
    
    User->>Frontend: Input Script Idea
    Frontend->>Gemini AI: Generate Script Request
    Gemini AI->>Gemini AI: Analyze Genre & Tone
    Gemini AI->>Frontend: Return Generated Script
    Frontend->>User: Display Script
    
    User->>Frontend: Request Storyboard
    Frontend->>Gemini AI: Analyze Script Scenes
    Gemini AI->>Gemini AI: Generate Visual Boards
    Gemini AI->>Frontend: Return Storyboards
    Frontend->>User: Display Storyboards
    
    User->>Frontend: Save Project
    Frontend->>Storage: Store Project Data
    Storage->>Frontend: Confirmation
    Frontend->>User: Project Saved
```

---

## 🎯 CineCode Challenge Alignment

<table>
<tr>
<th>Challenge Area</th>
<th>Our Solution</th>
<th>Status</th>
</tr>
<tr>
<td>🎨 <b>Storyboarding & Pre-Viz</b></td>
<td>AI-generated storyboards, shot planning, digital rehearsals</td>
<td>✅ Implemented</td>
</tr>
<tr>
<td>💰 <b>Budgeting & Cost Planning</b></td>
<td>Script-to-budget estimator, predictive analytics, tracking dashboard</td>
<td>✅ Implemented</td>
</tr>
<tr>
<td>🌱 <b>Sustainability</b></td>
<td>Optimized workflows reduce production time and waste</td>
<td>🔄 In Progress</td>
</tr>
<tr>
<td>🚀 <b>Open Innovation</b></td>
<td>AI assistant, collaboration tools, real-time feedback</td>
<td>✅ Implemented</td>
</tr>
</table>

---

## 📥 Installation

### Prerequisites
```bash
node >= 18.0.0
npm >= 9.0.0
```

### Quick Start
```bash
# Clone the repository
git clone https://github.com/yourusername/cinemat-ai.git
cd cinemat-ai

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your Google Gemini API key

# Run development server
npm run dev

# Access the app
# Open http://localhost:9002
```

### Available Scripts
```bash
npm run dev          # Start development server (port 9002)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run typecheck    # TypeScript type checking
npm run genkit:dev   # Start Genkit development
npm run genkit:watch # Start Genkit with watch mode
```

---

## 🎨 Feature Showcase

### Script Editor
<table>
<tr>
<td width="50%">

**Features:**
- Real-time collaborative editing
- Industry-standard formatting
- Auto-save and version control
- Keyboard shortcuts for power users
- Export to PDF, Final Draft, etc.

</td>
<td width="50%">

**AI Assistance:**
- Context-aware suggestions
- Grammar and style checks
- Dialogue optimization
- Character consistency
- Plot structure analysis

</td>
</tr>
</table>

### Storyboard Generator

**Workflow:**
- Script Scene
- ↓ Gemini AI Analysis
- ↓ Visual Composition
- ↓ Camera Angles & Shots
- ↓ Interactive Storyboard

### Budget Dashboard
```mermaid
graph LR
    A[Total Budget] --> B[Production]
    A --> C[Post-Production]
    A --> D[Cast & Crew]
    A --> E[Equipment]
    
    B --> B1[Sets: 30%]
    B --> B2[Props: 15%]
    
    C --> C1[Editing: 15%]
    C --> C2[VFX: 10%]
    
    D --> D1[Actors: 12%]
    D --> D2[Crew: 8%]
    
    E --> E1[Camera: 6%]
    E --> E2[Lighting: 4%]
    
    style A fill:#FF6B6B
    style B fill:#4ECDC4
    style C fill:#95E1D3
    style D fill:#F38181
    style E fill:#FFEAA7
```

---

## 🎯 Use Cases

| User Type | Primary Use | Key Features |
|-----------|-------------|--------------|
| 🎬 **Directors** | Pre-visualization & Planning | Storyboards, Shot Planning, Scene Breakdown |
| ✍️ **Screenwriters** | Script Development | AI Writing Assistant, Format Tools, Collaboration |
| 💼 **Producers** | Budget & Logistics | Cost Estimation, Tracking, Predictive Analytics |
| 🎓 **Students** | Learning & Practice | Templates, Tutorials, Community Resources |
| 🎥 **Indie Filmmakers** | All-in-One Solution | Full Workflow from Script to Pre-Production |

---

## 🌟 Roadmap

- [x] AI Script Generation with Gemini
- [x] Storyboard Creation
- [x] Budget Planning Tools
- [x] User Authentication
- [x] Collaborative Editing
- [ ] Advanced Scene Simulation
- [ ] 3D Pre-Visualization
- [ ] Production Scheduling
- [ ] Sustainability Metrics
- [ ] Mobile App
- [ ] API for Third-Party Integration
- [ ] Marketplace for Templates

---

## 📈 Performance Metrics

**Lighthouse Score:**
- **Performance:** 85/100 ████████░░
- **Accessibility:** 100/100 ██████████
- **Best Practices:** 95/100 █████████░
- **SEO:** 100/100 ██████████

---

## 🤝 Contributing

We welcome contributions! Whether you're fixing bugs, improving documentation, or proposing new features, we'd love to have you as part of the CineMat AI community.

```bash
# Fork the repository
# Create your feature branch
git checkout -b feature/AmazingFeature

# Commit your changes
git commit -m 'Add some AmazingFeature'

# Push to the branch
git push origin feature/AmazingFeature

# Open a Pull Request
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🙏 Acknowledgments

- **CineCode Hackathon** by Storyvord for the inspiration
- **Google Gemini AI** for powering our intelligent features
- **Google Genkit** for seamless AI integration
- **Next.js Team** for an incredible framework
- **Open Source Community** for amazing tools and libraries

---

<div align="center">

**Built with ❤️ for filmmakers, by filmmakers**

**Powered by Google Gemini AI**

---

**⭐ Star this repo if you find it helpful!**

</div>
