import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, Calculator, Globe } from 'lucide-react'

const subjects = [
  {
    id: 'math',
    name: 'Mathematics',
    description: 'Practice mathematical problems and concepts',
    icon: Calculator,
    color: 'bg-blue-500'
  },
  {
    id: 'croatian',
    name: 'Croatian Language',
    description: 'Improve your Croatian language skills',
    icon: BookOpen,
    color: 'bg-red-500'
  },
  {
    id: 'english',
    name: 'English Language',
    description: 'Practice English comprehension and grammar',
    icon: Globe,
    color: 'bg-green-500'
  }
]

export default function HomePage() {
  return (
    <div className="px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Choose Your Subject
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Practice with real Matura exam questions and get AI-powered explanations 
          to help you understand the concepts better.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {subjects.map((subject) => {
          const IconComponent = subject.icon
          return (
            <Card key={subject.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className={`w-16 h-16 ${subject.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">{subject.name}</CardTitle>
                <CardDescription>{subject.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={`/${subject.id}`}>
                  <Button className="w-full" size="lg">
                    Start Practice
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
