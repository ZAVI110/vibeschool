# LearnAI: Adaptive AI Professor & Classroom Assistant

LearnAI is a futuristic, AI-integrated educational platform designed to provide a personalized learning experience through **Retrieval-Augmented Generation (RAG)**. It combines document intelligence, real-time speech processing, and interactive assessment tools to act as a complete digital tutor.

---

## 🚀 Key Features

### 1. Adaptive AI Professor
* **Contextual Tutoring**: Implements RAG to extract data from user-uploaded PDFs, ensuring the AI grounds its answers in specific course materials rather than general knowledge.
* **Educational Level Mapping**: Automatically adjusts response complexity and difficulty based on user profiles (School, College, or University level).
* **Multimodal Output**: Generates structured lectures, flashcards, interactive roadmaps, and complex diagrams tailored to the user's specific goals.

### 2. Classroom Mode
* **Live Transcription**: Implements continuous Web Speech API for real-time, hands-free lecture-to-text conversion.
* **Instant Q&A**: Dynamically detects questions within live speech and provides instant holographic answers without interrupting the transcript flow.
* **Auto-Summarization**: Converts entire lecture transcripts into structured, high-quality Markdown notes with a single click.

### 3. Interactive Quizzes & Assessments
* **Interactive MCQs**: Dynamic multiple-choice questions with real-time grading, "correct answer" highlighting, and a "Generate More" feature that uses unique random seeds for fresh content.
* **Rapid Fire Mode**: Employs a **Semantic Keyword Matching Algorithm** to grade text-based answers based on conceptual accuracy and key term usage rather than exact string matching.

### 4. Technical Visualizations
* **Mermaid.js Integration**: Automatically renders Flowcharts, Mindmaps, and Digital Logic Circuits (DLD) directly from AI prompts with full-width, readable scaling.
* **LaTeX Math Engine**: Renders complex mathematical formulas, equations, and matrices using KaTeX for high academic rigor.

---

## 🛠️ Technical Stack

* **Frontend**: React.js, TypeScript, Tailwind CSS.
* **UI Components**: Shadcn/UI, Lucide Icons, Framer Motion.
* **Backend & Auth**: Supabase (Authentication, PostgreSQL, Edge Functions).
* **AI Orchestration**: Supabase Edge Functions (Deno runtime) calling LLM providers.
* **Document Processing**: PDF.js (Client-side RAG extraction).
* **Diagrams & Math**: Mermaid.js, KaTeX.

---

## ⚙️ Setup & Installation

Follow these steps to ensure the project runs correctly on any system:

### 1. Clone the Repository
```bash
git clone [https://github.com/YOUR_USERNAME/learn-ai.git](https://github.com/YOUR_USERNAME/learn-ai.git)
cd learn-ai
2. Install Dependencies
Bash

npm install
3. Environment Configuration
Create a .env file in the root directory and add your Supabase credentials:

Code snippet

VITE_SUPABASE_URL=[https://your-project-id.supabase.co](https://your-project-id.supabase.co)
VITE_SUPABASE_ANON_KEY=your-anon-public-key
4. Supabase Edge Function Setup
The AI logic resides in a Supabase Edge Function named transform-vibe.

Install Supabase CLI: npm install supabase --save-dev

Login: npx supabase login

Link Project: npx supabase link --project-ref your-project-id

Deploy Function:

Bash

npx supabase functions deploy transform-vibe
Note: Ensure your Edge Function has access to an LLM API Key via Supabase Secrets: npx supabase secrets set OPENAI_API_KEY=sk-xxxx

5. Start Development Server
Bash

npm run dev
📂 Project Structure
Plaintext

├── src
│   ├── components
│   │   └── layout
│   │       ├── Sidebar.tsx      # Global collapsible navigation
│   │       └── Navbar.tsx       # Top branding bar
│   ├── pages
│   │   ├── Transform.tsx        # AI Tutor / Professor Mode
│   │   ├── Classroom.tsx        # Live Lecture / Speech Mode
│   │   ├── Dashboard.tsx        # User Progress & Subject Hub
│   │   └── Subjects.tsx         # Full Subject Grid
│   ├── integrations
│   │   └── supabase             # DB Client & Auth setup
│   └── App.tsx                  # Routing & Global Layout
├── supabase
│   └── functions
│       └── transform-vibe       # AI Prompt Logic (Deno)
└── README.md
📄 PDF Worker Configuration
To prevent version mismatch errors where the API version does not match the Worker version, this project imports the PDF worker directly from the locally installed pdfjs-dist package:

TypeScript

import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'; 
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;