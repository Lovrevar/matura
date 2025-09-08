import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar } from 'lucide-react'

interface LevelPageProps {
  params: {
    subject: string
    level: string
  }
}

// Mock data for available exam years
const examYears = [
  { year: 2025, available: true, description: 'Latest Matura exam with complete question set' },
  { year: 2024, available: false, description: 'Coming soon' },
  { year: 2023, available: false, description: 'Coming soon' },
  { year: 2022, available: true, description: 'Sample exam with AI explanations' },
  { year: 2021, available: false, description: 'Coming soon' },
  { year: 2020, available: false, description: 'Coming soon' },
]

const subjectNames: { [key: string]: string } = {
  'math': 'Mathematics',
  'croatian': 'Croatian Language',
  'english': 'English Language'
}

export default function LevelPage({ params }: LevelPageProps) {
  const subjectName = subjectNames[params.subject] || params.subject

  return (
    <div className="px-4 py-8">
      <div className="mb-8">
        <Link href={`/${params.subject}`}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Levels
          </Button>
        </Link>
        
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {subjectName} - Level {params.level}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select an exam year to start practicing with real Matura questions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {examYears.map((exam) => (
          <Card 
            key={exam.year} 
            className={`hover:shadow-lg transition-shadow ${!exam.available ? 'opacity-60' : ''}`}
          >
            <CardHeader className="text-center">
              <div className={`w-16 h-16 ${exam.available ? 'bg-blue-500' : 'bg-gray-400'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-xl">Matura {exam.year}</CardTitle>
              <CardDescription>{exam.description}</CardDescription>
            </CardHeader>
            <CardContent>
              {exam.available ? (
                <Link href={`/${params.subject}/${params.level}/${exam.year}`}>
                  <Button className="w-full" size="lg">
                    Start Exam
                  </Button>
                </Link>
              ) : (
                <Button className="w-full" size="lg" disabled>
                  Coming Soon
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
