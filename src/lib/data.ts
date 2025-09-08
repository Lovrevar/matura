import { supabase, isSupabaseConfigured } from './supabase'
import { Subject, Level, Exam, Question } from '@/types'

export async function getSubjects(): Promise<Subject[]> {
  if (!isSupabaseConfigured || !supabase) {
    return mockData.subjects
  }

  const { data, error } = await supabase
    .from('subjects')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching subjects:', error)
    return mockData.subjects
  }

  return data || mockData.subjects
}

export async function getLevels(): Promise<Level[]> {
  if (!isSupabaseConfigured || !supabase) {
    return mockData.levels
  }

  const { data, error } = await supabase
    .from('levels')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching levels:', error)
    return mockData.levels
  }

  return data || mockData.levels
}

export async function getExams(subjectId: string, levelId: string): Promise<Exam[]> {
  if (!isSupabaseConfigured || !supabase) {
    return mockData.exams.filter(exam => 
      exam.subject_id === subjectId && exam.level_id === levelId
    )
  }

  const { data, error } = await supabase
    .from('exams')
    .select('*')
    .eq('subject_id', subjectId)
    .eq('level_id', levelId)
    .order('year', { ascending: false })

  if (error) {
    console.error('Error fetching exams:', error)
    return mockData.exams.filter(exam => 
      exam.subject_id === subjectId && exam.level_id === levelId
    )
  }

  return data || []
}

export async function getExamQuestions(examId: string): Promise<Question[]> {
  if (!isSupabaseConfigured || !supabase) {
    return mockData.questions.filter(q => q.exam_id === examId)
  }

  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('exam_id', examId)
    .order('order')

  if (error) {
    console.error('Error fetching questions:', error)
    return mockData.questions.filter(q => q.exam_id === examId)
  }

  return data || []
}

export async function getExamByParams(subject: string, level: string, year: number): Promise<Exam | null> {
  // For development, use mock data if Supabase is not configured
  if (!isSupabaseConfigured || !supabase) {
    return mockData.exams.find(exam => 
      exam.subject_id === subject && 
      exam.level_id === level && 
      exam.year === year
    ) || null
  }

  const { data, error } = await supabase
    .from('exams')
    .select(`
      *,
      subjects!inner(name),
      levels!inner(name)
    `)
    .eq('subjects.name', subject)
    .eq('levels.name', level)
    .eq('year', year)
    .single()

  if (error) {
    console.error('Error fetching exam:', error)
    return null
  }

  return data
}

export async function getQuestionsByExamParams(subject: string, level: string, year: number): Promise<Question[]> {
  // For development, use mock data if Supabase is not configured
  if (!isSupabaseConfigured || !supabase) {
    const examId = `${subject}-${level.toLowerCase()}-${year}`
    return mockData.questions.filter(q => q.exam_id === examId)
  }

  const exam = await getExamByParams(subject, level, year)
  if (!exam) return []

  return getExamQuestions(exam.id)
}

// Mock data for development (when Supabase is not configured)
export const mockData = {
  subjects: [
    { id: 'math', name: 'Mathematics' },
    { id: 'croatian', name: 'Croatian Language' },
    { id: 'english', name: 'English Language' }
  ] as Subject[],
  
  levels: [
    { id: 'A', name: 'A' },
    { id: 'B', name: 'B' }
  ] as Level[],
  
  exams: [
    {
      id: 'math-a-2022',
      subject_id: 'math',
      level_id: 'A',
      year: 2022,
      title: 'Mathematics A Level - 2022'
    },
    {
      id: 'math-a-2025',
      subject_id: 'math',
      level_id: 'A',
      year: 2025,
      title: 'Mathematics A Level - 2025'
    }
  ] as Exam[],
  
  questions: [
    {
      id: 'q1',
      exam_id: 'math-a-2022',
      type: 'multiple_choice' as const,
      text: 'What is the value of x² - √x when x = 1?',
      options: ['1/2', '1', '0', '√2'],
      correct: '0',
      points: 1,
      order: 1
    },
    {
      id: 'q2',
      exam_id: 'math-a-2022',
      type: 'multiple_select' as const,
      text: 'Which of the following fractions can be reduced to the same value? (Select all that apply)',
      options: ['3x + 8y / 4xy', '10xy / 2x - 5y', '3x - 4 / 6x + 8y', '4y + 3y / xy - 2y'],
      correct: ['3x + 8y / 4xy', '4y + 3y / xy - 2y'],
      points: 1,
      order: 2
    },
    {
      id: 'q3',
      exam_id: 'math-a-2022',
      type: 'numeric' as const,
      text: 'Calculate the exact value of the expression and enter your answer as a decimal number.',
      correct: 2.5,
      tolerance: 0.1,
      points: 2,
      order: 3
    },
    
    // Matura 2025 A Level Questions
    {
      id: 'q2025-1',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Čemu je jednako $x^4 \\cdot \\sqrt[3]{x^2}$ ?',
      options: ['$x^{5/2}$', '$x^{8/3}$', '$x^{14/3}$', '$x^{11/2}$'],
      correct: '$x^{14/3}$',
      points: 1,
      order: 1,
      explanation: 'Za rješavanje ovog zadatka, trebamo primijeniti pravila potenciranja.\n\nImamo: $x^4 \\cdot \\sqrt[3]{x^2}$\n\n**Korak 1:** Pretvorimo korijen u potenciju\n$$\\sqrt[3]{x^2} = x^{\\frac{2}{3}}$$\n\n**Korak 2:** Množenje potencija iste baze\n$$x^4 \\cdot x^{\\frac{2}{3}} = x^{4 + \\frac{2}{3}}$$\n\n**Korak 3:** Zajednički nazivnik\n$$4 = \\frac{12}{3} \\text{ pa } 4 + \\frac{2}{3} = \\frac{14}{3}$$\n\n**Korak 4:** Rezultat\n$$x^{\\frac{14}{3}}$$\n\n**Napomena:** Kubni korijen je definiran za sve realne $x$, pa vrijedi za sve realne $x$.\n\n**Česte greške:** dobiti $x^{\\frac{5}{2}}$ ili $x^{\\frac{8}{3}}$ zbog krivog zbrajanja eksponenata.'
    },
    {
      id: 'q2025-2',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koji se od navedenih razlomaka može skratiti za sve cijele brojeve $x$ i $y$ za koje je definiran?',
      options: ['$\\frac{3x + 8y}{4xy}$', '$\\frac{10xy}{2x - 5y}$', '$\\frac{3x - 4y}{6x + 8y}$', '$\\frac{4y + 3y}{xy - 2y}$'],
      correct: '$\\frac{4y + 3y}{xy - 2y}$',
      points: 1,
      order: 2
    },
    {
      id: 'q2025-3',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Početna cijena nekog proizvoda povećava se za 50%, a zatim se dobivena umanjuje za 50%. Koja od navedenih tvrdnja vrijedi za konačnu cijenu toga proizvoda?',
      options: ['Jednaka je 50% početne cijene.', 'Jednaka je 75% početne cijene.', 'Jednaka je 100% početne cijene.', 'Jednaka je 125% početne cijene.'],
      correct: 'Jednaka je 75% početne cijene.',
      points: 1,
      order: 3
    },
    {
      id: 'q2025-4',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'U nekom je razredu 13 učenika rođenih 2004. godine i 11 učenika rođenih 2005. godine. Kolika je vjerojatnost da je slučajnim odabirom odabran učenik rođen 2004. godine?',
      options: ['1/13', '1/12', '13/24', '11/13'],
      correct: '13/24',
      points: 1,
      order: 4
    },
    {
      id: 'q2025-5',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Čemu je jednako jedno rješenje kvadratne jednadžbe $x^2 - x - c = 0$?',
      options: ['$\\frac{-1 + \\sqrt{1-4c}}{2}$', '$\\frac{-1 + \\sqrt{1+4c}}{2}$', '$\\frac{1 + \\sqrt{1-4c}}{2}$', '$\\frac{1 + \\sqrt{1+4c}}{2}$'],
      correct: '$\\frac{1 + \\sqrt{1+4c}}{2}$',
      points: 1,
      order: 5,
      explanation: 'Za rješavanje kvadratne jednadžbe $x^2 - x - c = 0$ koristimo kvadratnu formulu.\n\n**Korak 1:** Identificiramo koeficijente\nZa jednadžbu $ax^2 + bx + c = 0$:\n- $a = 1$\n- $b = -1$ \n- $c = -c$ (konstanta)\n\n**Korak 2:** Primijenimo kvadratnu formulu\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$\n\nUvrštavanjem naših koeficijenata:\n$$x = \\frac{-(-1) \\pm \\sqrt{(-1)^2 - 4(1)(-c)}}{2(1)}$$\n\n**Korak 3:** Pojednostavimo\n$$x = \\frac{1 \\pm \\sqrt{1 + 4c}}{2}$$\n\n**Korak 4:** Odredimo rješenja\nDva rješenja su:\n- $x_1 = \\frac{1 + \\sqrt{1 + 4c}}{2}$\n- $x_2 = \\frac{1 - \\sqrt{1 + 4c}}{2}$\n\n**Odgovor: $\\frac{1 + \\sqrt{1+4c}}{2}$** (jedno od rješenja)'
    },
    {
      id: 'q2025-6',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koja od navedenih tvrdnja vrijedi za rješenja svih kvadratnih jednadžba kojima je diskriminanta jednaka 19?',
      options: ['Rješenja su realni brojevi.', 'Rješenja nisu realni brojevi.', 'Umnožak rješenja iznosi 19.', 'Zbroj rješenja iznosi 19.'],
      correct: 'Rješenja su realni brojevi.',
      points: 1,
      order: 6
    },
    {
      id: 'q2025-7',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Na kojoj je slici prikazan graf funkcije f(x) = -0.5x + 1?',
      options: ['Slika A', 'Slika B', 'Slika C', 'Slika D'],
      correct: 'Slika B',
      points: 1,
      order: 7
    },
    {
      id: 'q2025-8',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'U trenutku uključivanja klimatizacijskog uređaja temperatura zraka u prostoriji iznosi je 28°C, a pet minuta nakon uključivanja iznosi je 26°C. Kojom je od navedenih funkcija opisana ovisnost temperature zraka T o vremenu t u minutama koje je proteklo od uključivanja klimatizacijskog uređaja ako se temperatura smanjuje jednoliko?',
      options: ['T(t) = -5/2 t + 26', 'T(t) = -5/2 t + 28', 'T(t) = -2/5 t + 26', 'T(t) = -2/5 t + 28'],
      correct: 'T(t) = -2/5 t + 28',
      points: 1,
      order: 8
    },
    {
      id: 'q2025-9',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koji je od navedenih pravaca paralelan pravcu 9x + 3y = 5?',
      options: ['y = -3x', 'y = -1/3 x', 'y = 1/3 x', 'y = 3x'],
      correct: 'y = -3x',
      points: 1,
      order: 9
    },
    {
      id: 'q2025-10',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Vektor $\\vec{a}$ prikazan je na slici. Što je od navedenoga zapis vektora $\\vec{a}$?',
      options: ['$\\vec{a} = -4\\vec{i} - 3\\vec{j}$', '$\\vec{a} = 4\\vec{i} - 3\\vec{j}$', '$\\vec{a} = -3\\vec{i} - 4\\vec{j}$', '$\\vec{a} = 3\\vec{i} - 4\\vec{j}$'],
      correct: '$\\vec{a} = -4\\vec{i} - 3\\vec{j}$',
      points: 1,
      order: 10,
      image: '/images/vector-graph-q10.svg',
      explanation: 'Da odredimo zapis vektora $\\vec{a}$, trebamo analizirati sliku:\n\n**Korak 1:** Odredimo početnu i završnu točku vektora\n- Vektor počinje u ishodištu $(0, 0)$\n- Završava u točki $(-4, -3)$\n\n**Korak 2:** Odredimo komponente vektora\n- $x$-komponenta: pomak od $0$ do $-4$ = $-4$\n- $y$-komponenta: pomak od $0$ do $-3$ = $-3$\n\n**Korak 3:** Zapišimo vektor u komponentnom obliku\nVektor možemo zapisati kao:\n$$\\vec{a} = -4\\vec{i} - 3\\vec{j}$$\n\ndje je:\n- $\\vec{i}$ jedinični vektor u smjeru pozitivne $x$-osi\n- $\\vec{j}$ jedinični vektor u smjeru pozitivne $y$-osi\n\n**Odgovor: $\\vec{a} = -4\\vec{i} - 3\\vec{j}$**'
    },
    {
      id: 'q2025-11',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koja je točka središte kružnice zadane jednadžbom $x^2 + y^2 + 4y = 0$?',
      options: ['$(0, -4)$', '$(0, -2)$', '$(0, 2)$', '$(0, 4)$'],
      correct: '$(0, -2)$',
      points: 1,
      order: 11
    },
    {
      id: 'q2025-12',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'U kompleksnoj su ravnini prikazane točke pridružene brojevima z₁, z₂, i z₃. Koja je tvrdnja točna za navedene brojeve?',
      options: ['z₁ = -z₂', 'z₁ = -z̄₃', 'z₂ = z̄₃', 'z₁ = z̄₃'],
      correct: 'z₁ = z̄₃',
      points: 1,
      order: 12
    },
    {
      id: 'q2025-13',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koja je od navedenih tvrdnja točna za svaki trokut?',
      options: ['Težište dijeli težišnicu u omjeru 2 : 1.', 'Visina trokuta spaja vrh i polovište nasuprutne stranice trokuta.', 'Simetrala kuta trokuta okomita je na stranicu nasuprutnu tomu kutu.', 'Simetrale stranica trokuta sijeku se u ortocentru.'],
      correct: 'Težište dijeli težišnicu u omjeru 2 : 1.',
      points: 1,
      order: 13
    },
    {
      id: 'q2025-14',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Pravci AB i CD prikazani na slici su paralelni. Ako je |BC|:|CE| = 3:5 i |AB| = 24 cm, kolika je duljina CD?',
      options: ['9 cm', '9.6 cm', '14.4 cm', '15 cm'],
      correct: '14.4 cm',
      points: 1,
      order: 14
    },
    {
      id: 'q2025-15',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koja od navedenih tvrdnja nije točna?',
      options: ['Obodni je kut nad promjerom pravi.', 'Obodni je kut dvostruko manji od pripadnoga središnjeg kuta.', 'Ako se opseg kruga povećava dva puta, dva mu se puta povećava i površina.', 'Ako se polumjer kruga povećava dva puta, dva mu se puta povećava i opseg.'],
      correct: 'Ako se opseg kruga povećava dva puta, dva mu se puta povećava i površina.',
      points: 1,
      order: 15
    },
    {
      id: 'q2025-16',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Duljine kateta pravokutnog trokuta su 5 cm i 12 cm. Koliko iznosi tangens kuta nasuprotno kraćoj kateti?',
      options: ['5/13', '5/12', '12/13', '12/5'],
      correct: '5/12',
      points: 1,
      order: 16
    },
    {
      id: 'q2025-17',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Što od navedenoga vrijedi za duljine stranica x, y i z te kut φ trokuta prikazanog na slici?',
      options: ['cos φ = (x² + y² - z²)/(2xy)', 'cos φ = (x² + y² - z²)/(2yz)', 'cos φ = (x² + z² - y²)/(2xy)', 'cos φ = (y² + z² - x²)/(2yz)'],
      correct: 'cos φ = (x² + y² - z²)/(2xy)',
      points: 1,
      order: 17
    },
    {
      id: 'q2025-18',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'U kojem se kvadrantu koordinatnoga sustava nalazi točka E(t) brojeve kružnice pridruženi broju t tako da vrijedi cos t = 0.15 i tg t < 0?',
      options: ['u prvome', 'u drugome', 'u trećemu', 'u četvrtome'],
      correct: 'u četvrtome',
      points: 1,
      order: 18
    },
    {
      id: 'q2025-19',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Na slici je prikazan kvadar ABCDEFGH i pravac DG. S kojom je od navedenih ravnina pravac DG usporedан?',
      options: ['ADH', 'ABF', 'BCF', 'EFH'],
      correct: 'BCF',
      points: 1,
      order: 19
    },
    {
      id: 'q2025-20',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koliko iznosi volumen tijela koje nastaje rotacijom pravokutnika sa stranicama duljina 7 cm i 8 cm oko kraće stranice?',
      options: ['196π cm³', '224π cm³', '392π cm³', '448π cm³'],
      correct: '392π cm³',
      points: 1,
      order: 20
    },
    {
      id: 'q2025-21',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koliko iznosi peti član geometrijskog niza kojemu je prvi član 2, a četvrti -54?',
      options: ['-486', '-162', '162', '486'],
      correct: '162',
      points: 1,
      order: 21
    },
    {
      id: 'q2025-22',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Čemu je jednaka derivacija funkcije f(x) = -x⁻⁵?',
      options: ["f'(x) = -5x⁻⁶", "f'(x) = -5x⁻⁴", "f'(x) = 5x⁻⁶", "f'(x) = 5x⁻⁴"],
      correct: "f'(x) = 5x⁻⁶",
      points: 1,
      order: 22
    },
    {
      id: 'q2025-23',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koliko iznosi nagib tangente na graf funkcije f(x) = 5√x + 1 u točki s apscisom x = 9?',
      options: ['5/6', '11/6', '15/2', '17/2'],
      correct: '5/6',
      points: 1,
      order: 23
    },
    {
      id: 'q2025-24',
      exam_id: 'math-a-2025',
      type: 'multiple_choice' as const,
      text: 'Koji je od navedenih intervala slika funkcije f(x) = |x - 5| + 7?',
      options: ['(-∞, -7]', '(-7, -5)', '(5, 7)', '[7, +∞)'],
      correct: '[7, +∞)',
      points: 1,
      order: 24
    },
    {
      id: 'q2025-25',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Racionalizirajte nazivnik razlomka 1/√5.',
      correct: '√5/5',
      tolerance: 0,
      points: 1,
      order: 25
    },
    {
      id: 'q2025-26',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Riješite nejednadžbu 3 - (2x - 5) < 4 i rješenje zapišite uz pomoć intervala.',
      correct: '(2, +∞)',
      tolerance: 0,
      points: 1,
      order: 26
    },
    {
      id: 'q2025-27',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Izraz x² + y² - 2xy - 1 zapišite u obliku umnoška dvaju linearnih faktora.',
      correct: '(x - y - 1)(x - y + 1)',
      tolerance: 0,
      points: 1,
      order: 27
    },
    {
      id: 'q2025-28',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Napišite trigonometrijski zapis nekog kompleksnog broja kojemu je pridružena točka na imaginarnoj osi u kompleksnoj (Gaussovoj) ravnini.',
      correct: 'r(cos(π/2) + i sin(π/2))',
      tolerance: 0,
      points: 1,
      order: 28
    },
    {
      id: 'q2025-29-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Za koliko je broj 4·10¹⁰⁰ veći od broja 3·10¹⁰⁰? Rezultat zapišite znanstvenim zapisom.',
      correct: '1·10¹⁰⁰',
      tolerance: 0,
      points: 1,
      order: 29
    },
    {
      id: 'q2025-29-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Poredajte od najmanjega do najvećega brojeve a⁻¹, a⁻², a⁻³, a⁻⁴ za svaki a < -1.',
      correct: 'a⁻⁴, a⁻², a⁻³, a⁻¹',
      tolerance: 0,
      points: 1,
      order: 30
    },
    {
      id: 'q2025-30-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Riješite jednadžbu 2 - (7m + 1)/5 = m.',
      correct: 'm = 1/2',
      tolerance: 0,
      points: 1,
      order: 31
    },
    {
      id: 'q2025-30-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Marko u jednoj minuti pretrči 200 metara, a Luka u jednoj minuti biciklom prijeđe 500 metara. Ako je svaki od njih prešao put od šest kilometara, koliko je minuta više Marko trčao nego što je Luka vozio bicikl?',
      correct: '18',
      tolerance: 0,
      points: 1,
      order: 32
    },
    {
      id: 'q2025-31-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Koliko iznosi mod prikazanih podataka? (Tablica s brojem djece i visinom)',
      correct: '116',
      tolerance: 0,
      points: 1,
      order: 33
    },
    {
      id: 'q2025-31-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Koliko iznosi medijan skupa podataka o visini djece u toj skupini ako je naknadno upisano i dijete visine 123 cm?',
      correct: '116',
      tolerance: 0,
      points: 1,
      order: 34
    },
    {
      id: 'q2025-32-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Pravac je zadan jednadžbom y = 4x - 8. Koliko iznosi udaljenost točke s koordinatama (2, -1) od zadanog pravca?',
      correct: '3',
      tolerance: 0.1,
      points: 1,
      order: 35
    },
    {
      id: 'q2025-32-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Koliko iznosi površina trokuta koji zadani pravac određuje s koordinatnim osima?',
      correct: '8',
      tolerance: 0.1,
      points: 1,
      order: 36
    },
    {
      id: 'q2025-33-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Duljina vektora a⃗ je 5, duljina vektora b⃗ je 10 i vrijedi a⃗ · b⃗ = 25. Koliko iznosi mjera kuta određenog vektorima a⃗ i b⃗?',
      correct: '60',
      tolerance: 1,
      points: 1,
      order: 37
    },
    {
      id: 'q2025-33-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Koliko iznosi |a⃗ - b⃗|?',
      correct: '5√3',
      tolerance: 0.1,
      points: 1,
      order: 38
    },
    {
      id: 'q2025-34-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Zadana je kvadratna funkcija f(x) = 3x² + 12x - 15. Napišite jednadžbu osi simetrije grafa funkcije f.',
      correct: 'x = -2',
      tolerance: 0,
      points: 1,
      order: 39
    },
    {
      id: 'q2025-34-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Odredite sve realne brojeve x za koje funkcija f poprima negativne vrijednosti.',
      correct: '(-5, 1)',
      tolerance: 0,
      points: 1,
      order: 40
    },
    {
      id: 'q2025-35-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Izraz 1 - 2 log₂ 3 zapišite kao jedan logaritam za svaki a za koji je definiran.',
      correct: 'log₂(a²/9)',
      tolerance: 0,
      points: 1,
      order: 41
    },
    {
      id: 'q2025-35-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Funkcijom B(d) = 50·1.05ᵈ procjenjuje se broj posjeta novoj mrežnoj stranici neke trgovine d dana nakon objave te stranice. Koji će dan od objave prema toj procjeni mrežna stranica prvi put imati 1135 posjeta?',
      correct: '60',
      tolerance: 1,
      points: 1,
      order: 42
    },
    {
      id: 'q2025-36-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Nacrtajte graf neke parne funkcije. (This is a drawing task - for demo purposes)',
      correct: 'Drawing task',
      tolerance: 0,
      points: 1,
      order: 43
    },
    {
      id: 'q2025-36-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Odredite domenu funkcije f(x) = log(x - 6)⁴.',
      correct: '(-∞, 6) ∪ (6, +∞)',
      tolerance: 0,
      points: 1,
      order: 44
    },
    {
      id: 'q2025-37-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Na slici je prikazan graf funkcije f(x) = A sin(Bx + π/5) + D. Odredite vrijednost koeficijenta B.',
      correct: '2',
      tolerance: 0.1,
      points: 1,
      order: 45
    },
    {
      id: 'q2025-37-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Odredite vrijednost koeficijenta D.',
      correct: '-1',
      tolerance: 0.1,
      points: 1,
      order: 46
    },
    {
      id: 'q2025-38-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Duljine dviju stranica trokuta su 1 cm i 2 cm, a površina mu je 12/13 cm². Koliko iznosi duljina treće stranice toga trokuta?',
      correct: '√5',
      tolerance: 0.1,
      points: 1,
      order: 47
    },
    {
      id: 'q2025-38-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Koliko iznosi površina pobočja pravilne četverostrane piramide kojoj je osnovni brid duljine 12.6 cm, a kut između ravnine osnovke (baze) i ravnine pobočke mjere 48°31\'?',
      correct: '126',
      tolerance: 2,
      points: 1,
      order: 48
    },
    {
      id: 'q2025-39-1',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Ako funkcija f(x) = (4x - a)/(x² + 1) za x = 2 postiže lokalni maksimum, odredite a za koji ta funkcija postiže lokalni minimum.',
      correct: 'a = 4',
      tolerance: 0,
      points: 1,
      order: 49
    },
    {
      id: 'q2025-39-2',
      exam_id: 'math-a-2025',
      type: 'numeric' as const,
      text: 'Banka je izradila set novih kovanica različite veličine tako da svaka sljedeća kovanica ima za 1.5 mm veći promjer od prethodne. Koliko je kovanica u setu ako je promjer najveće kovanice za 60% veći od promjera najmanje kovanice, a prosječan je promjer svih kovanica 26 mm?',
      correct: '9',
      tolerance: 0,
      points: 1,
      order: 50
    }
  ] as Question[]
}
