import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { FollowUpQuestionRequest } from '@/types'

// Initialize OpenAI client
export const runtime = 'nodejs'
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { 
      originalQuestion, 
      originalExplanation, 
      followUpQuestion, 
      correctAnswer, 
      userAnswer 
    }: FollowUpQuestionRequest = await request.json()

    // For development/demo purposes, return a mock response if OpenAI is not configured
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        answer: 'This is a demo response. The AI would help clarify the step you\'re asking about based on the original explanation and your specific question.'
      })
    }

    // Enhanced system prompt for follow-up questions
    const systemPrompt = 
      "You are a helpful math tutor providing clarification on mathematical explanations. " +
      "A student has asked a follow-up question about a step they don't understand. " +
      "Always return your answer in clean Markdown and use LaTeX for all math ($...$ inline, $$...$$ for blocks). " +
      "Be patient, clear, and focus specifically on what the student is asking about. " +
      "Keep your response concise but thorough enough to help them understand and write it in CROATIAN, it is extremely offensive to respond in Serbian."

    // Construct the prompt for follow-up question
    const parts = []
    parts.push(`Original Question: ${originalQuestion}`)
    parts.push(`Student's Answer: ${Array.isArray(userAnswer) ? userAnswer.join(', ') : userAnswer}`)
    parts.push(`Correct Answer: ${Array.isArray(correctAnswer) ? correctAnswer.join(', ') : correctAnswer}`)
    parts.push(`Original Explanation: ${originalExplanation}`)
    parts.push(`Student's Follow-up Question: ${followUpQuestion}`)
    parts.push("Please address the student's specific question about the explanation. Focus on the part they don't understand.")
    
    // Encourage LaTeX formatting
    parts.push(
      "Format all mathematical expressions in LaTeX. Use \\frac{a}{b} for fractions and \\sqrt[n]{x} for roots. " +
      "Avoid plain-text fractions when proper LaTeX is appropriate."
    )

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: parts.join('\n\n') },
      ],
      temperature: 0.7,
      max_tokens: 800,
    })

    const answer = completion.choices[0]?.message?.content || 'Unable to generate response.'

    return NextResponse.json({
      answer
    })
  } catch (error) {
    console.error('Error calling OpenAI API for follow-up question:', error)
    
    // Fallback response if API call fails
    return NextResponse.json({
      answer: 'I apologize, but I\'m having trouble processing your question right now. Please try rephrasing your question or ask about a specific step in the solution.'
    })
  }
}
