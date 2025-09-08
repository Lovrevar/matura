import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Star, TrendingUp } from 'lucide-react'

interface SubjectPageProps {
  params: {
    subject: string
  }
}

const levels = [
  {
    id: 'A',
    name: 'Level A',
    description: 'Basic level - foundational concepts and simpler problems',
    icon: Star,
    color: 'bg-green-500'
  },
  {
    id: 'B',
    name: 'Level B',
    description: 'Advanced level - complex problems and higher-order thinking',
    icon: TrendingUp,
    color: 'bg-orange-500'
  }
]

const subjectNames: { [key: string]: string } = {
  'math': 'Mathematics',
  'croatian': 'Croatian Language',
  'english': 'English Language'
}

export default function SubjectPage({ params }: SubjectPageProps) {
  const subjectName = subjectNames[params.subject] || params.subject

  return (
    <div className="px-4 py-8">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Subjects
          </Button>
        </Link>
        
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {subjectName}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your exam level to start practicing with past exam questions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {levels.map((level) => {
          const IconComponent = level.icon
          return (
            <Card key={level.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className={`w-16 h-16 ${level.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">{level.name}</CardTitle>
                <CardDescription>{level.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={`/${params.subject}/${level.id}`}>
                  <Button className="w-full" size="lg">
                    Select {level.name}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
