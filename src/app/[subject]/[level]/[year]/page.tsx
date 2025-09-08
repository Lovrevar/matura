'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft } from 'lucide-react'
import { Question, UserAnswer, ExplanationResponse } from '@/types'
import { getQuestionsByExamParams } from '@/lib/data'
import QuestionCard from '@/components/QuestionCard'

interface ExamPageProps {
  params: {
    subject: string
    level: string
    year: string
  }
}

export default function ExamPage({ params }: ExamPageProps) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [userAnswers, setUserAnswers] = useState<{ [questionId: string]: UserAnswer }>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const examQuestions = await getQuestionsByExamParams(
          params.subject, 
          params.level, 
          parseInt(params.year)
        )
        setQuestions(examQuestions)
      } catch (error) {
        console.error('Error fetching questions:', error)
        setQuestions([])
      } finally {
        setLoading(false)
      }
    }

    fetchQuestions()
  }, [params])

  const handleAnswerChange = (questionId: string, answer: string | string[] | number) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: {
        questionId,
        answer
      }
    }))
  }

  const checkAnswerLogic = async (questionId: string, answer: string | string[] | number) => {
    const question = questions.find(q => q.id === questionId)
    if (!question) return { isCorrect: false, explanation: undefined }

    let isCorrect = false

    // Check answer based on question type
    switch (question.type) {
      case 'multiple_choice':
        isCorrect = answer === question.correct
        break
      case 'multiple_select':
        const userAnswerArray = Array.isArray(answer) ? answer : []
        const correctArray = Array.isArray(question.correct) ? question.correct : []
        isCorrect = JSON.stringify(userAnswerArray.sort()) === JSON.stringify(correctArray.sort())
        break
      case 'numeric':
        const userNum = typeof answer === 'number' ? answer : parseFloat(answer as string)
        const correctNum = typeof question.correct === 'number' ? question.correct : parseFloat(question.correct as string)
        const tolerance = question.tolerance || 0
        isCorrect = Math.abs(userNum - correctNum) <= tolerance
        break
    }

    // Use pre-stored explanation from question data for incorrect answers
    let explanation = undefined
    if (!isCorrect) {
      explanation = question.explanation || 'This question requires understanding of the mathematical concepts involved. Review the problem step by step.'
    }

    return { isCorrect, explanation }
  }

  const handleAnswerChangeAndCheck = async (questionId: string, answer: string | string[] | number) => {
    // Check the answer first using the provided answer
    const result = await checkAnswerLogic(questionId, answer)
    
    // Then set the answer with the result
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: {
        questionId,
        answer,
        isCorrect: result.isCorrect,
        explanation: result.explanation
      }
    }))
  }

  const handleResetAnswer = (questionId: string) => {
    setUserAnswers(prev => {
      const newAnswers = { ...prev }
      delete newAnswers[questionId]
      return newAnswers
    })
  }



  const answeredQuestions = Object.keys(userAnswers).length
  const correctAnswers = Object.values(userAnswers).filter(answer => answer.isCorrect === true).length
  const progress = questions.length > 0 ? (answeredQuestions / questions.length) * 100 : 0

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading exam...</div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="px-4 py-8">
        <Link href={`/${params.subject}/${params.level}`}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Years
          </Button>
        </Link>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            No questions available
          </h1>
          <p className="text-gray-600">
            This exam is not yet available. Please try another year.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 py-8">
      <div className="mb-8">
        <Link href={`/${params.subject}/${params.level}`}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Years
          </Button>
        </Link>
        
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {params.subject.charAt(0).toUpperCase() + params.subject.slice(1)} - Level {params.level} - {params.year}
          </h1>
          <p className="text-gray-600">
            Answer the questions below and check your responses. Get AI explanations for incorrect answers.
          </p>
        </div>

        {/* Progress sidebar */}
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-80">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Answered</span>
                      <span>{answeredQuestions}/{questions.length}</span>
                    </div>
                    <Progress value={progress} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-green-600 font-medium">Correct</div>
                      <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
                    </div>
                    <div>
                      <div className="text-red-600 font-medium">Incorrect</div>
                      <div className="text-2xl font-bold text-red-600">
                        {answeredQuestions - correctAnswers}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Questions */}
          <div className="flex-1 space-y-6">
            {questions.map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                questionNumber={index + 1}
                userAnswer={userAnswers[question.id]}
                onAnswerChange={(answer) => handleAnswerChange(question.id, answer)}
                onAnswerChangeAndCheck={(answer) => handleAnswerChangeAndCheck(question.id, answer)}
                onResetAnswer={() => handleResetAnswer(question.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
