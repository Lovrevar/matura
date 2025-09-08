# Matura Exam Practice Platform

A Next.js 14 web application for practicing Croatian Matura exams with AI-powered explanations.

## Features

- **Subject Navigation**: Choose from Mathematics, Croatian Language, and English Language
- **Level Selection**: Practice with Level A (basic) or Level B (advanced) questions
- **Exam Years**: Access past exam questions from different years
- **Question Types**: 
  - Multiple Choice (radio buttons)
  - Multiple Select (checkboxes)
  - Numeric Answer (with tolerance checking)
- **AI Explanations**: Get detailed explanations for incorrect answers using OpenAI
- **Progress Tracking**: Visual progress indicator and answer statistics

## Tech Stack

- **Frontend**: Next.js 14 with App Router, TypeScript, TailwindCSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Backend**: Supabase (PostgreSQL database)
- **AI Integration**: OpenAI GPT-4o-mini for explanations
- **Styling**: TailwindCSS with custom design system

## Setup Instructions

### Prerequisites

Make sure you have Node.js 18+ installed on your system.

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key
```

### 3. Database Setup (Supabase)

1. Create a new Supabase project
2. Run the schema creation script: `supabase-schema.sql`
3. Run the seed data script: `supabase-seed.sql`
4. Update your `.env.local` with your Supabase credentials

### 4. Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── [subject]/      # Dynamic route for subjects
│   ├── api/            # API routes
│   └── globals.css     # Global styles
├── components/         # React components
│   └── ui/            # shadcn/ui components
├── lib/               # Utility functions
├── types/             # TypeScript type definitions
└── ...
```

## Database Schema

- **subjects**: Available exam subjects (Math, Croatian, English)
- **levels**: Exam difficulty levels (A, B)
- **exams**: Specific exams for subject/level/year combinations
- **questions**: Individual questions with answers and metadata

## API Routes

- `POST /api/explain`: Get AI explanations for incorrect answers

## Development Notes

- The app includes mock data for development when Supabase is not configured
- AI explanations fall back to demo text when OpenAI API key is not provided
- All components are fully typed with TypeScript
- Responsive design works on mobile, tablet, and desktop

## Deployment

1. Set up your Supabase database with the provided schema
2. Configure environment variables in your deployment platform
3. Deploy to Vercel, Netlify, or your preferred hosting service

```bash
npm run build
npm start
```
"# matura" 
