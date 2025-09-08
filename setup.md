# Quick Setup Guide

## 1. Install Node.js
Download and install Node.js 18+ from [nodejs.org](https://nodejs.org/)

## 2. Install Dependencies
```bash
npm install
```

## 3. Environment Setup
```bash
cp env.template .env.local
```
Then edit `.env.local` with your actual API keys.

## 4. Database Setup (Optional for demo)
The app works with mock data out of the box. For full functionality:

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run `supabase-schema.sql` in your Supabase SQL editor
3. Run `supabase-seed.sql` to add sample data
4. Update `.env.local` with your Supabase credentials

## 5. OpenAI Setup (Optional for demo)
1. Get an API key from [OpenAI](https://platform.openai.com/)
2. Add it to `.env.local` as `OPENAI_API_KEY`

## 6. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see your app!

## Demo Features Available Without Setup
- Navigation through subjects, levels, and years
- Sample Math Level A 2022 exam with 3 questions
- Basic answer checking
- Mock AI explanations

## Full Features With Setup
- Real database integration
- AI-powered explanations for wrong answers
- Ability to add more exams and questions
