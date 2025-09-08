'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckCircle, XCircle, HelpCircle, Send } from 'lucide-react'
import { Question, UserAnswer, FollowUpQuestionResponse } from '@/types'
import MathMarkdown from '@/components/MathMarkdown'

interface QuestionCardProps {
  question: Question
  questionNumber: number
  userAnswer?: UserAnswer
  onAnswerChange: (answer: string | string[] | number) => void
  onAnswerChangeAndCheck: (answer: string | string[] | number) => void
  onResetAnswer: () => void
}

export default function QuestionCard({
  question,
  questionNumber,
  userAnswer,
  onAnswerChange,
  onAnswerChangeAndCheck,
  onResetAnswer
}: QuestionCardProps) {
  const [localAnswer, setLocalAnswer] = useState<string | string[] | number>('')
  const [followUpQuestion, setFollowUpQuestion] = useState('')
  const [followUpAnswer, setFollowUpAnswer] = useState('')
  const [isLoadingFollowUp, setIsLoadingFollowUp] = useState(false)

  const handleAnswerSubmit = () => {
    if (localAnswer !== '' && (!Array.isArray(localAnswer) || localAnswer.length > 0)) {
      onAnswerChangeAndCheck(localAnswer)
    }
  }

  const handleFollowUpQuestion = async () => {
    if (!followUpQuestion.trim() || !userAnswer?.explanation) return

    setIsLoadingFollowUp(true)
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          originalQuestion: question.text,
          originalExplanation: userAnswer.explanation,
          followUpQuestion: followUpQuestion,
          correctAnswer: question.correct,
          userAnswer: userAnswer.answer
        }),
      })

      if (response.ok) {
        const data: FollowUpQuestionResponse = await response.json()
        setFollowUpAnswer(data.answer)
      } else {
        setFollowUpAnswer('Sorry, I couldn\'t process your question. Please try again.')
      }
    } catch (error) {
      console.error('Error asking follow-up question:', error)
      setFollowUpAnswer('Sorry, there was an error processing your question. Please try again.')
    } finally {
      setIsLoadingFollowUp(false)
    }
  }

  // Update local answer when userAnswer changes (for try again functionality)
  useEffect(() => {
    if (userAnswer && userAnswer.answer !== undefined) {
      setLocalAnswer(userAnswer.answer)
    }
  }, [userAnswer])

  // Reset local answer when userAnswer is cleared
  useEffect(() => {
    if (!userAnswer) {
      setLocalAnswer('')
    }
  }, [userAnswer])

  const renderQuestionInput = () => {
    switch (question.type) {
      case 'multiple_choice':
        return (
          <RadioGroup
            value={localAnswer as string}
            onValueChange={(value) => setLocalAnswer(value)}
            className="space-y-3"
          >
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-start space-x-2">
                <RadioGroupItem value={option} id={`${question.id}-${index}`} className="mt-1" />
                <Label htmlFor={`${question.id}-${index}`} className="text-sm flex-1 cursor-pointer">
                  <span className="font-medium">{String.fromCharCode(65 + index)}.</span>{' '}
                  <MathMarkdown className="prose prose-sm max-w-none inline">
                    {option}
                  </MathMarkdown>
                </Label>
              </div>
            ))}
          </RadioGroup>
        )

      case 'multiple_select':
        return (
          <div className="space-y-3">
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-start space-x-2">
                <Checkbox
                  id={`${question.id}-${index}`}
                  checked={Array.isArray(localAnswer) && localAnswer.includes(option)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setLocalAnswer(prev => 
                        Array.isArray(prev) ? [...prev, option] : [option]
                      )
                    } else {
                      setLocalAnswer(prev => 
                        Array.isArray(prev) ? prev.filter(item => item !== option) : []
                      )
                    }
                  }}
                  className="mt-1"
                />
                <Label htmlFor={`${question.id}-${index}`} className="text-sm flex-1 cursor-pointer">
                  <span className="font-medium">{String.fromCharCode(65 + index)}.</span>{' '}
                  <MathMarkdown className="prose prose-sm max-w-none inline">
                    {option}
                  </MathMarkdown>
                </Label>
              </div>
            ))}
          </div>
        )

      case 'numeric':
        return (
          <div className="space-y-2">
            <Label htmlFor={`${question.id}-input`}>Your answer:</Label>
            <Input
              id={`${question.id}-input`}
              type="number"
              step="any"
              placeholder="Enter your answer"
              value={localAnswer as string}
              onChange={(e) => setLocalAnswer(parseFloat(e.target.value) || e.target.value)}
              className="max-w-xs"
            />
          </div>
        )

      default:
        return null
    }
  }

  const renderFeedback = () => {
    if (!userAnswer || userAnswer.isCorrect === undefined) return null

    if (userAnswer.isCorrect) {
      return (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2 text-green-800">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">Correct!</span>
          </div>
        </div>
      )
    } else {
      return (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center space-x-2 text-red-800 mb-2">
            <XCircle className="w-5 h-5" />
            <span className="font-medium">Incorrect</span>
          </div>
          <div className="text-sm text-red-700 mb-2">
            <strong>Correct answer:</strong> {
               <MathMarkdown className="prose prose-sm max-w-none inline">
               {Array.isArray(question.correct)
                 ? question.correct.map(String).join(', ')
                 : String(question.correct)}
             </MathMarkdown>
            }
          </div>
          {(userAnswer.explanation || question.explanation) && (
            <div className="text-sm text-red-700">
              <strong>Explanation:</strong>
              <MathMarkdown className="prose prose-sm max-w-none mt-1">
                {userAnswer.explanation || question.explanation || ''}
              </MathMarkdown>
            </div>
          )}
          
          {(userAnswer.explanation || question.explanation) && (
            <div className="mt-4 border-t border-red-200 pt-4">
              <div className="text-sm text-red-700 mb-2">
                <strong>Need clarification? Ask a follow-up question:</strong>
              </div>
              <div className="flex gap-2">
                <Input
                  value={followUpQuestion}
                  onChange={(e) => setFollowUpQuestion(e.target.value)}
                  placeholder="e.g., I don't understand step 1, how did you get that answer?"
                  className="flex-1 text-sm"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !isLoadingFollowUp) {
                      handleFollowUpQuestion()
                    }
                  }}
                />
                <Button
                  onClick={handleFollowUpQuestion}
                  disabled={!followUpQuestion.trim() || isLoadingFollowUp}
                  size="sm"
                  className="px-3"
                >
                  {isLoadingFollowUp ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
              
              {followUpAnswer && (
                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="text-sm text-blue-800 mb-1">
                    <strong>AI Clarification:</strong>
                  </div>
                  <MathMarkdown className="prose prose-sm max-w-none text-blue-700">
                    {followUpAnswer}
                  </MathMarkdown>
                </div>
              )}
            </div>
          )}
        </div>
      )
    }
  }

  const canCheck = localAnswer !== '' && (
    question.type !== 'multiple_select' || 
    (Array.isArray(localAnswer) && localAnswer.length > 0)
  )

  const isAnswered = userAnswer && userAnswer.isCorrect !== undefined

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Question {questionNumber}</span>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <HelpCircle className="w-4 h-4" />
            <span>{question.points} {question.points === 1 ? 'point' : 'points'}</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <MathMarkdown className="prose prose-base max-w-none text-base leading-relaxed">
            {question.text}
          </MathMarkdown>
          
          {question.image && (
            <div className="my-4">
              <img 
                src={question.image} 
                alt={`Question ${questionNumber} diagram`}
                className="max-w-full h-auto border rounded-lg"
              />
            </div>
          )}

          {renderQuestionInput()}

          <div className="flex items-center space-x-4">
            <Button 
              onClick={handleAnswerSubmit}
              disabled={!canCheck || isAnswered}
              className="min-w-24"
            >
              {isAnswered ? 'Checked' : 'Check'}
            </Button>
            
            {isAnswered && (
              <Button 
                variant="outline" 
                onClick={() => {
                  setLocalAnswer('')
                  onResetAnswer()
                }}
              >
                Try Again
              </Button>
            )}
          </div>

          {renderFeedback()}
        </div>
      </CardContent>
    </Card>
  )
}
