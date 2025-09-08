import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

// Initialize OpenAI client
export const runtime = 'nodejs'
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})



export async function POST(request: NextRequest) {
  try {
    const { question, correctAnswer, userAnswer, questionType, options } = await request.json()

    // For development/demo purposes, return a mock explanation if OpenAI is not configured
    if (!process.env.OPENAI_API_KEY) {
      const mockExplanations: { [key: string]: string } = {
        'multiple_choice': `The correct answer is ${Array.isArray(correctAnswer) ? correctAnswer.join(', ') : correctAnswer}. This question tests your understanding of the mathematical concept. Review the relationships between the given options and apply the relevant mathematical principles.`,
        'multiple_select': `The correct answers are ${Array.isArray(correctAnswer) ? correctAnswer.join(' and ') : correctAnswer}. For multiple selection questions, you need to identify all correct options. Look for common patterns or properties that make these specific choices correct.`,
        'numeric': `The correct answer is ${correctAnswer}. When solving numeric problems, make sure to follow the order of operations and check your calculations. Consider what mathematical rules or formulas apply to this type of problem.`
      }
      
      return NextResponse.json({
        status: 'incorrect',
        correctAnswer,
        explanation: mockExplanations[questionType] || `The correct answer is ${Array.isArray(correctAnswer) ? correctAnswer.join(', ') : correctAnswer}. Review the mathematical concepts related to this problem type.`
      })
    }

    // Updated system prompt for better LaTeX formatting
    const systemPrompt =
      "You are a helpful math tutor. Always return your answer in clean Markdown and use LaTeX for all math ($...$ inline, $$...$$ for blocks). " +
      "Prefer clear, step-by-step explanations. Keep under ~350 words unless absolutely necessary."

    // Construct the prompt based on question type
    const parts = []
    parts.push(`A student got this question wrong:`)
    parts.push(`Question: ${question}`)
    
    if (options && options.length > 0) {
      parts.push(`Options:\n${options.map((opt: string, idx: number) => `${String.fromCharCode(65 + idx)}. ${opt}`).join('\n')}`)
    }
    
    parts.push(`Correct answer: ${Array.isArray(correctAnswer) ? correctAnswer.join(', ') : correctAnswer}`)
    parts.push(`Student's answer: ${Array.isArray(userAnswer) ? userAnswer.join(', ') : userAnswer}`)
    parts.push(`Napiši kako doći do točnog odgovora na hrvatskom, napiši ukratko bez predetaljnog objašnjenja`)
    
    // Encourage LaTeX formatting
    parts.push(
      "Format all mathematical expressions in LaTeX. Use \\frac{a}{b} for fractions and \\sqrt[n]{x} for roots. " +
      "Avoid plain-text fractions like 12/3 when a proper LaTeX fraction is appropriate."
    )
    
    // Optional: constrain verbosity
    parts.push("Keep the explanation concise; avoid repeating the question verbatim; show only essential steps.")

    const first = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: parts.join('\n') },
      ],
      temperature: 0.7,
      max_tokens: 800,
    })

    let explanation = first.choices[0]?.message?.content ?? ''
    
    // Length continuation fallback
    if (first.choices[0]?.finish_reason === 'length') {
      const cont = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: parts.join('\n') },
          { role: 'assistant', content: explanation },
          { role: 'user', content: 'Continue and finish neatly.' },
        ],
        temperature: 0.7,
        max_tokens: 800,
      })
      explanation += `\n\n${cont.choices[0]?.message?.content ?? ''}`
    }

    return NextResponse.json({
      status: 'incorrect',
      correctAnswer,
      explanation
    })
  } catch (error) {
    console.error('Error calling OpenAI API:', error)
    
    // Fallback explanation if API call fails
    return NextResponse.json({
      status: 'incorrect',
      correctAnswer: 'Unknown',
      explanation: 'This question requires careful analysis of the mathematical concepts involved. Review the problem step by step and consider the relationships between the given elements.'
    })
  }

}
