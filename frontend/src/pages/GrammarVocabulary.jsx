
import { useEffect, useMemo, useState } from 'react'
import {
  getGrammarProgress,
  completeGrammarLesson,
  uncompleteGrammarLesson
} from '../services/grammarService'
import {
  BookOpen,
  Search,
  SpellCheck,
  Languages,
  BriefcaseBusiness,
  GraduationCap,
  CheckCircle2,
  Clock3,
  ArrowRight,
  Lightbulb,
  Target,
  X
} from 'lucide-react'

import DashboardSidebar from '../components/DashboardSidebar'
import './GrammarVocabulary.css'

const lessons = [
  {
    id: 1,
    title: 'Parts of Speech',
    category: 'Grammar',
    level: 'Beginner',
    duration: '10 min',
    description: 'Understand nouns, pronouns, verbs, adjectives and other parts of speech.',
    topics: ['Nouns', 'Pronouns', 'Verbs', 'Adjectives'],
    explanation:
      'Parts of speech are the different categories of words based on their function in a sentence.',
    example: 'The intelligent student completed her assignment.',
    tip: 'Identify what each word does in a sentence to understand its part of speech.'
  },
  {
    id: 2,
    title: 'Tenses',
    category: 'Grammar',
    level: 'Beginner',
    duration: '15 min',
    description: 'Learn how to express actions in the past, present and future.',
    topics: ['Present', 'Past', 'Future'],
    explanation:
      'Tenses show when an action happens. English has three main time categories: present, past and future.',
    example: 'I study every day. I studied yesterday. I will study tomorrow.',
    tip: 'Pay attention to time expressions such as yesterday, currently and tomorrow.'
  },
  {
    id: 3,
    title: 'Articles',
    category: 'Grammar',
    level: 'Beginner',
    duration: '8 min',
    description: 'Learn the correct use of a, an and the.',
    topics: ['A', 'An', 'The'],
    explanation:
      'Articles are words used before nouns. A and an are indefinite articles, while the is a definite article.',
    example: 'I saw a bird. The bird was sitting on an old tree.',
    tip: 'Use an before vowel sounds, not simply before vowel letters.'
  },
  {
    id: 4,
    title: 'Subject-Verb Agreement',
    category: 'Grammar',
    level: 'Intermediate',
    duration: '12 min',
    description: 'Make sure subjects and verbs agree correctly in sentences.',
    topics: ['Singular subjects', 'Plural subjects', 'Common errors'],
    explanation:
      'A verb must agree with its subject in number and person.',
    example: 'She works in a software company. They work in a software company.',
    tip: 'Check whether the subject is singular or plural before choosing the verb.'
  },
  {
    id: 5,
    title: 'Active and Passive Voice',
    category: 'Grammar',
    level: 'Intermediate',
    duration: '15 min',
    description: 'Understand how to change sentence structures without changing their meaning.',
    topics: ['Active voice', 'Passive voice', 'Sentence transformation'],
    explanation:
      'Active voice emphasizes the person performing an action. Passive voice emphasizes the receiver of the action.',
    example: 'Active: The developer fixed the bug. Passive: The bug was fixed by the developer.',
    tip: 'Use active voice for clear and direct professional communication.'
  },
  {
    id: 6,
    title: 'Conditional Sentences',
    category: 'Grammar',
    level: 'Advanced',
    duration: '18 min',
    description: 'Express possibilities, conditions, imaginary situations and their results.',
    topics: ['Zero conditional', 'First conditional', 'Second conditional', 'Third conditional'],
    explanation:
      'Conditional sentences describe a condition and the result that follows from it.',
    example: 'If I prepare well, I will perform confidently in the interview.',
    tip: 'Understand whether the condition is real, possible or imaginary.'
  },
  {
    id: 7,
    title: 'Professional Vocabulary',
    category: 'Vocabulary',
    level: 'Beginner',
    duration: '10 min',
    description: 'Build a useful vocabulary for everyday workplace communication.',
    topics: ['Collaborate', 'Prioritize', 'Deadline', 'Feedback'],
    explanation:
      'Professional vocabulary helps you communicate clearly and confidently in academic and workplace situations.',
    example: 'We should prioritize the tasks before the project deadline.',
    tip: 'Learn new words through sentences instead of memorizing isolated definitions.'
  },
  {
    id: 8,
    title: 'Business Communication',
    category: 'Vocabulary',
    level: 'Intermediate',
    duration: '12 min',
    description: 'Learn useful expressions for meetings, emails and workplace discussions.',
    topics: ['As discussed', 'Moving forward', 'Follow up', 'On the same page'],
    explanation:
      'Business expressions help make workplace communication more precise, polite and professional.',
    example: 'I am writing to follow up on our previous discussion.',
    tip: 'Choose polite and clear expressions when communicating professionally.'
  },
  {
    id: 9,
    title: 'Synonyms and Antonyms',
    category: 'Vocabulary',
    level: 'Beginner',
    duration: '10 min',
    description: 'Expand your vocabulary by learning words with similar and opposite meanings.',
    topics: ['Synonyms', 'Antonyms', 'Word choice'],
    explanation:
      'Synonyms have similar meanings, while antonyms have opposite meanings.',
    example: 'Begin – Start (synonyms). Begin – End (antonyms).',
    tip: 'Use synonyms to avoid repeating the same words in writing.'
  },
  {
    id: 10,
    title: 'Idioms and Expressions',
    category: 'Vocabulary',
    level: 'Advanced',
    duration: '15 min',
    description: 'Understand common English idioms and use them in the right context.',
    topics: ['Break the ice', 'Once in a blue moon', 'A piece of cake'],
    explanation:
      'Idioms are expressions whose meanings cannot always be understood from their individual words.',
    example: 'The first activity helped everyone break the ice.',
    tip: 'Learn the situation in which an idiom is appropriate before using it.'
  },
  {
    id: 11,
    title: 'Interview Vocabulary',
    category: 'Vocabulary',
    level: 'Intermediate',
    duration: '12 min',
    description: 'Learn words and expressions that help you answer interview questions.',
    topics: ['Strengths', 'Achievements', 'Adaptability', 'Problem-solving'],
    explanation:
      'Interview vocabulary helps you describe your abilities, experience and professional goals.',
    example: 'I am adaptable and enjoy learning new technologies.',
    tip: 'Support professional words with real examples from your experience.'
  },
  {
    id: 12,
    title: 'Email and Formal Writing',
    category: 'Vocabulary',
    level: 'Advanced',
    duration: '15 min',
    description: 'Learn formal expressions for professional emails and written communication.',
    topics: ['Greetings', 'Requests', 'Clarifications', 'Closings'],
    explanation:
      'Formal writing uses clear, respectful and structured language for professional situations.',
    example: 'Could you please share the updated project report?',
    tip: 'Keep professional emails concise, polite and focused on one purpose.'
  }
]

const filters = ['All', 'Grammar', 'Vocabulary']
const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced']

function GrammarVocabulary() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeLevel, setActiveLevel] = useState('All Levels')
  const [search, setSearch] = useState('')
  const [completed, setCompleted] = useState([])
  const [selectedLesson, setSelectedLesson] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadProgress() {
      try {
        const savedProgress = await getGrammarProgress()

        if (isMounted) {
          setCompleted(savedProgress)
        }
      } catch (error) {
        console.error('Failed to load grammar progress:', error)
      }
    }

    loadProgress()

    return () => {
      isMounted = false
    }
  }, [])

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const matchesCategory =
        activeFilter === 'All' || lesson.category === activeFilter

      const matchesLevel =
        activeLevel === 'All Levels' || lesson.level === activeLevel

      const searchText = search.toLowerCase()

      const matchesSearch =
        lesson.title.toLowerCase().includes(searchText) ||
        lesson.description.toLowerCase().includes(searchText) ||
        lesson.topics.some((topic) =>
          topic.toLowerCase().includes(searchText)
        )

      return matchesCategory && matchesLevel && matchesSearch
    })
  }, [activeFilter, activeLevel, search])

  const toggleComplete = async (id) => {
    const isCompleted = completed.includes(id)

    try {
      if (isCompleted) {
        await uncompleteGrammarLesson(id)

        setCompleted((previous) =>
          previous.filter((item) => item !== id)
        )
      } else {
        await completeGrammarLesson(id)

        setCompleted((previous) => [...previous, id])
      }
    } catch (error) {
      console.error('Failed to update grammar progress:', error)
      alert(error.message || 'Unable to update lesson progress. Please try again.')
    }
  }

  const grammarCount = lessons.filter(
    (lesson) => lesson.category === 'Grammar'
  ).length

  const vocabularyCount = lessons.filter(
    (lesson) => lesson.category === 'Vocabulary'
  ).length

  const progress = Math.round((completed.length / lessons.length) * 100)

  return (
    <div className="dashboard-page">
      <DashboardSidebar />

      <div className="grammar-page">
        <main className="grammar-container">

          <header className="grammar-header">
            <div>
              <span className="grammar-eyebrow">LEARN & IMPROVE</span>
              <h1>Grammar & Vocabulary</h1>
              <p>
                Build stronger English foundations and communicate
                with confidence.
              </p>
            </div>
            <div className="grammar-header-icon">
              <BookOpen size={30} />
            </div>
          </header>

          <section className="grammar-welcome">
            <div className="welcome-content">
              <span>YOUR LEARNING JOURNEY</span>
              <h2>Learn a little. Improve every day.</h2>
              <p>
                Strengthen your grammar, discover useful words and
                develop professional communication skills.
              </p>
              <a href="#lesson-library" className="welcome-button">
                Explore lessons <ArrowRight size={17} />
              </a>
            </div>
            <div className="welcome-illustration">
              <BookOpen size={82} strokeWidth={1.1} />
            </div>
          </section>

          <section className="grammar-stats">
            <div className="grammar-stat-card">
              <div className="stat-icon green">
                <SpellCheck size={21} />
              </div>
              <div>
                <span>Grammar lessons</span>
                <strong>{grammarCount}</strong>
              </div>
            </div>

            <div className="grammar-stat-card">
              <div className="stat-icon orange">
                <Languages size={21} />
              </div>
              <div>
                <span>Vocabulary lessons</span>
                <strong>{vocabularyCount}</strong>
              </div>
            </div>

            <div className="grammar-stat-card">
              <div className="stat-icon blue">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Lessons completed</span>
                <strong>{completed.length}/{lessons.length}</strong>
              </div>
            </div>
          </section>

          <section className="grammar-progress-card">
            <div className="progress-heading">
              <div>
                <h3>Your learning progress</h3>
                <p>Keep going. Every completed lesson counts.</p>
              </div>
              <strong>{progress}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </section>

          <section className="grammar-library" id="lesson-library">
            <div className="library-heading">
              <div>
                <span className="grammar-eyebrow">YOUR RESOURCES</span>
                <h2>Explore learning topics</h2>
                <p>Choose a topic and start improving your English.</p>
              </div>
              <div className="library-count">
                {filteredLessons.length} lessons
              </div>
            </div>

            <div className="grammar-controls">
              <div className="grammar-tabs">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    className={activeFilter === filter ? 'selected' : ''}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="grammar-search">
                <Search size={18} />
                <input
                  type="search"
                  placeholder="Search lessons or topics..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            </div>

            <div className="grammar-level-filter">
              <span>Difficulty:</span>
              {levels.map((level) => (
                <button
                  key={level}
                  className={activeLevel === level ? 'selected' : ''}
                  onClick={() => setActiveLevel(level)}
                >
                  {level}
                </button>
              ))}
            </div>

            <div className="grammar-lesson-grid">
              {filteredLessons.map((lesson) => {
                const isCompleted = completed.includes(lesson.id)

                return (
                  <article className="grammar-lesson-card" key={lesson.id}>
                    <div className="lesson-card-top">
                      <div className={`lesson-icon ${lesson.category.toLowerCase()}`}>
                        {lesson.category === 'Grammar'
                          ? <SpellCheck size={22} />
                          : <Languages size={22} />}
                      </div>
                      {isCompleted && (
                        <span className="completed-label">
                          <CheckCircle2 size={14} /> Completed
                        </span>
                      )}
                    </div>

                    <div className="lesson-meta">
                      <span>{lesson.category}</span>
                      <span>{lesson.level}</span>
                    </div>

                    <h3>{lesson.title}</h3>
                    <p className="lesson-description">{lesson.description}</p>

                    <div className="lesson-duration">
                      <Clock3 size={15} />
                      {lesson.duration}
                    </div>

                    <div className="lesson-card-actions">
                      <button
                        className="lesson-start-button"
                        onClick={() => setSelectedLesson(lesson)}
                      >
                        {isCompleted ? 'Review lesson' : 'Start learning'}
                        <ArrowRight size={16} />
                      </button>

                      <button
                        className={`lesson-check-button ${isCompleted ? 'done' : ''}`}
                        onClick={() => toggleComplete(lesson.id)}
                        aria-label={
                          isCompleted
                            ? 'Mark as incomplete'
                            : 'Mark as completed'
                        }
                        title={
                          isCompleted
                            ? 'Mark as incomplete'
                            : 'Mark as completed'
                        }
                      >
                        <CheckCircle2 size={19} />
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>

            {filteredLessons.length === 0 && (
              <div className="grammar-empty">
                <Search size={30} />
                <h3>No lessons found</h3>
                <p>Try another search term or change your filters.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setActiveFilter('All')
                    setActiveLevel('All Levels')
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>

          <section className="grammar-tips">
            <div className="tips-icon">
              <Lightbulb size={23} />
            </div>
            <div>
              <h3>A useful learning tip</h3>
              <p>
                Learn one grammar rule and use it to write five original
                sentences. Practice helps you remember what you learn.
              </p>
            </div>
          </section>

          <footer className="grammar-footer">
            <span>FluentVani</span>
            <span>Small steps. Strong communication.</span>
          </footer>
        </main>
      </div>

      {selectedLesson && (
        <div
          className="lesson-modal-overlay"
          onClick={() => setSelectedLesson(null)}
        >
          <section
            className="lesson-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lesson-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedLesson(null)}
              aria-label="Close lesson"
            >
              <X size={20} />
            </button>

            <span className="grammar-eyebrow">
              {selectedLesson.category} · {selectedLesson.level}
            </span>
            <h2 id="lesson-modal-title">{selectedLesson.title}</h2>
            <p className="modal-description">
              {selectedLesson.description}
            </p>

            <div className="modal-section">
              <h3><BookOpen size={18} /> Lesson explanation</h3>
              <p>{selectedLesson.explanation}</p>
            </div>

            <div className="modal-section">
              <h3><GraduationCap size={18} /> Topics covered</h3>
              <div className="modal-topic-list">
                {selectedLesson.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
            </div>

            <div className="modal-example">
              <span>EXAMPLE</span>
              <p>{selectedLesson.example}</p>
            </div>

            <div className="modal-tip">
              <Lightbulb size={19} />
              <p>{selectedLesson.tip}</p>
            </div>

            <button
              className="modal-complete-button"
              onClick={() => {
                if (!completed.includes(selectedLesson.id)) {
                  toggleComplete(selectedLesson.id)
                }
                setSelectedLesson(null)
              }}
            >
              <CheckCircle2 size={18} />
              {completed.includes(selectedLesson.id)
                ? 'Already completed'
                : 'Mark lesson as completed'}
            </button>
          </section>
        </div>
      )}
    </div>
  )
}

export default GrammarVocabulary
