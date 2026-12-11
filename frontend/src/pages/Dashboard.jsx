
import { Link, useNavigate } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo'
import { useAuth } from '../context/AuthContext'
import ProfileDropdown from '../components/ProfileDropdown'
import DashboardSidebar from '../components/DashboardSidebar'
import { getSpeakingSessions } from '../services/speakingService'
import { getWritingSessions } from '../services/writingService'
import { useEffect, useState } from 'react'


import {
  LayoutDashboard,
  PenLine,
  LogOut,
  Mic2,
  Headphones,
  BookOpen,
  Flame,
  Clock3,
  Target,
  Trophy,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Leaf,
  UserRound,
  ChevronRight,
  ChevronDown,
  Settings,
  ShieldCheck,
  Bell,
  CircleHelp,
} 

from 'lucide-react'

import './Dashboard.css'

const learningAreas = [
  {
    id: 'writing',
    icon: PenLine,
    title: 'Writing Studio',
    description: 'Express your thoughts and improve your writing skills.',
    progress: 65,
    level: 'Writing',
  },
  {
    id: 'speaking',
    icon: Mic2,
    title: 'Speaking Studio',
    description: 'Build confidence and speak English more naturally.',
    progress: 40,
    level: 'Speaking',
  },
  {
    id: 'listening',
    icon: Headphones,
    title: 'Listening Studio',
    description: 'Understand conversations and improve comprehension.',
    progress: 75,
    level: 'Listening',
  },
  {
    id: 'grammar',
    icon: BookOpen,
    title: 'Grammar & Vocabulary',
    description: 'Strengthen your grammar and discover useful words.',
    progress: 55,
    level: 'Grammar',
  },
]

const activities = [
  {
    icon: PenLine,
    title: 'Write about your day',
    detail: 'Writing practice',
    duration: '10 min',
    href: '#writing',
  },
  {
    icon: Headphones,
    title: 'Listen and understand',
    detail: 'Listening practice',
    duration: '5 min',
    href: '#listening',
  },
  {
    icon: BookOpen,
    title: 'Learn five new words',
    detail: 'Vocabulary practice',
    duration: '5 min',
    href: '#grammar',
  },
]

function Dashboard() {
  const navigate = useNavigate()

const { user, authLoading, logout } = useAuth()
const [speakingSessions, setSpeakingSessions] = useState([])
const [speakingLoading, setSpeakingLoading] = useState(true)
const [speakingError, setSpeakingError] = useState('')
const [writingSessions, setWritingSessions] = useState([])
const [writingLoading, setWritingLoading] = useState(true)
const [writingError, setWritingError] = useState('')
const speakingStats = {
  
  totalSessions: speakingSessions.length,

  totalWords: speakingSessions.reduce(
    (total, session) => total + (Number(session.word_count) || 0),
    0
  ),

  totalSentences: speakingSessions.reduce(
    (total, session) => total + (Number(session.sentence_count) || 0),
    0
  ),

  totalPracticeSeconds: speakingSessions.reduce(
    (total, session) => total + (Number(session.duration_seconds) || 0),
    0
  ),
  
}

const writingStats = {
  totalSessions: writingSessions.length,

  totalWords: writingSessions.reduce(
    (total, session) => total + (Number(session.word_count) || 0),
    0
  ),

  totalSentences: writingSessions.reduce(
    (total, session) => total + (Number(session.sentence_count) || 0),
    0
  ),

  totalPracticeSeconds: writingSessions.reduce(
    (total, session) => total + (Number(session.duration_seconds) || 0),
    0
  ),
}

const stats = [
  {
    icon: Mic2,
    value: speakingLoading
      ? '...'
      : speakingStats.totalSessions.toString(),
    label: 'Speaking sessions',
  },
  {
    icon: BookOpen,
    value: speakingLoading
      ? '...'
      : speakingStats.totalWords.toLocaleString(),
    label: 'Words spoken',
  },
  {
    icon: Target,
    value: speakingLoading
      ? '...'
      : speakingStats.totalSentences.toLocaleString(),
    label: 'Sentences spoken',
  },
  {
    icon: Clock3,
    value: speakingLoading
      ? '...'
      : `${Math.floor(speakingStats.totalPracticeSeconds / 60)} min`,
    label: 'Speaking practice time',
  },
  {
    icon: PenLine,
    value: writingLoading
      ? '...'
      : writingStats.totalSessions.toString(),
    label: 'Writing sessions',
  },
  {
    icon: BookOpen,
    value: writingLoading
      ? '...'
      : writingStats.totalWords.toLocaleString(),
    label: 'Words written',
  },
  {
    icon: Target,
    value: writingLoading
      ? '...'
      : writingStats.totalSentences.toLocaleString(),
    label: 'Sentences written',
  },
  {
    icon: Clock3,
    value: writingLoading
      ? '...'
      : `${Math.floor(writingStats.totalPracticeSeconds / 60)} min`,
    label: 'Writing practice time',
  },
]

useEffect(() => {
  if (authLoading || !user) return

  async function loadSpeakingData() {
    try {
      setSpeakingLoading(true)
      setSpeakingError('')

      const sessions = await getSpeakingSessions()
      setSpeakingSessions(sessions)
      console.log('Dashboard speaking sessions:', sessions)

    } catch (error) {
      console.error('Dashboard speaking data error:', error)
      setSpeakingError(error.message || 'Unable to load speaking data.')
    } finally {
      setSpeakingLoading(false)
    }
  }

  loadSpeakingData()
}, [authLoading, user])

useEffect(() => {
  if (authLoading || !user) return

  async function loadWritingData() {
    try {
      setWritingLoading(true)
      setWritingError('')

      const sessions = await getWritingSessions()
      setWritingSessions(sessions)

      console.log('Dashboard writing sessions:', sessions)
    } catch (error) {
      console.error('Dashboard writing data error:', error)
      setWritingError(error.message || 'Unable to load writing data.')
    } finally {
      setWritingLoading(false)
    }
  }

  loadWritingData()
}, [authLoading, user])

// LOGOUT FUNCTION
async function handleLogout() {
  try {
    const response = await fetch(
      'http://localhost:5000/api/auth/logout',
      {
        method: 'POST',
        credentials: 'include'
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Logout failed.')
    }

    logout()
    navigate('/', { replace: true })

  } catch (error) {
    console.error('Logout failed:', error)
    alert(error.message || 'Unable to log out. Please try again.')
  }
}

if (authLoading) {
  return null
}

if (!user) {
  return null
}
  return (
    <div className="dashboard-page">
      <DashboardSidebar />

      <main className="dashboard-main" id="overview">
        <header className="dashboard-header">
          
        <ProfileDropdown />
        </header>

        <section className="dashboard-hero">
          <div className="hero-content">
            <span className="hero-label">
              <Sparkles size={15} />
              YOUR DAILY JOURNEY
            </span>

            <h2>Make today count.</h2>

            <p>
              A little English practice every day can make a big difference.
              Choose an activity and take your next step.
            </p>

            <a href="#learning-areas" className="hero-button">
              Explore learning activities
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-decoration" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-center">
              <BookOpen size={48} strokeWidth={1.4} />
              <span>LEARN & GROW</span>
            </div>
            <Sparkles className="hero-sparkle sparkle-top" size={25} />
            <Leaf className="hero-sparkle sparkle-bottom" size={29} />
          </div>
        </section>

        <section className="dashboard-stats" aria-label="Learning statistics">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article className="stat-card" key={stat.label}>
                <div className="stat-icon">
                  <Icon size={22} strokeWidth={1.8} />
                </div>

                <div className="stat-content">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </article>
            )
          })}
        </section>

        <section className="dashboard-section" id="learning-areas">
          <div className="section-heading">
            <div>
              <p className="dashboard-eyebrow">BUILD YOUR SKILLS</p>
              <h2>Your learning areas</h2>
              <p className="section-description">
                Explore the four essential parts of English communication.
              </p>
            </div>
          </div>

          <div className="learning-grid">
            {learningAreas.map((area) => {
              const Icon = area.icon

              return (
                <article
                  className="learning-card"
                  id={area.id}
                  key={area.id}
                >
                  <div className="learning-card-header">
                    <div className="learning-icon">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>
                    <ArrowUpRight className="learning-arrow" size={20} />
                  </div>

                  <h3>{area.title}</h3>
                  <p className="learning-description">{area.description}</p>

                  <div className="progress-heading">
                    <span>{area.level} progress</span>
                    <strong>{area.progress}%</strong>
                  </div>

                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-label={`${area.level} sample progress`}
                    aria-valuenow={area.progress}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="progress-fill"
                      style={{ width: `${area.progress}%` }}
                    />
                  </div>
                    <Link
                      to={
                        area.id === 'writing'
                          ? '/writing-studio'
                          : area.id === 'speaking'
                          ? '/speaking-studio'
                          : area.id === 'listening'
                          ? '/listening-studio'
                          : '#grammar'
                      }
                      className="learning-card-link"
                    >
                      Explore activity
                      <ChevronRight size={17} />
                    </Link>
                </article>
              )
            })}
          </div>
        </section>
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <p className="dashboard-eyebrow">YOUR PROGRESS</p>
              <h2>Recent speaking activity</h2>
              <p className="section-description">
                Review your latest speaking practice sessions.
              </p>
            </div>

            <Link to="/speaking-studio" className="learning-card-link">
              View all
              <ChevronRight size={17} />
            </Link>
          </div>

          {speakingLoading ? (
            <p>Loading your speaking sessions...</p>
          ) : speakingError ? (
            <p>{speakingError}</p>
          ) : speakingSessions.length === 0 ? (
            <p>No speaking sessions yet. Start your first practice!</p>
          ) : (
            <div className="activity-list">
              {speakingSessions.slice(0, 3).map((session) => (
                <article className="activity-item" key={session.id}>
                  <div className="activity-icon">
                    <Mic2 size={21} />
                  </div>

                  <div className="activity-copy">
                    <strong>{session.topic_title}</strong>
                    <span>
                      {session.category || 'Speaking practice'} ·{' '}
                      {Number(session.word_count) || 0} words
                    </span>
                  </div>

                  <div className="activity-duration">
                    <Clock3 size={15} />
                    {Math.floor((Number(session.duration_seconds) || 0) / 60)} min
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <p className="dashboard-eyebrow">YOUR PROGRESS</p>
              <h2>Recent writing activity</h2>
              <p className="section-description">
                Review your latest writing practice sessions.
              </p>
            </div>

            <Link to="/writing-studio" className="learning-card-link">
              View all
              <ChevronRight size={17} />
            </Link>
          </div>

          {writingLoading ? (
            <p>Loading your writing sessions...</p>
          ) : writingError ? (
            <p>{writingError}</p>
          ) : writingSessions.length === 0 ? (
            <p>No writing sessions yet. Start your first practice!</p>
          ) : (
            <div className="activity-list">
              {writingSessions.slice(0, 3).map((session) => (
                <article className="activity-item" key={session.id}>
                  <div className="activity-icon">
                    <PenLine size={21} />
                  </div>

                  <div className="activity-copy">
                    <strong>{session.topic_title}</strong>
                    <span>
                      {session.category || 'Writing practice'} ·{' '}
                      {Number(session.word_count) || 0} words
                    </span>
                  </div>

                  <div className="activity-duration">
                    <Clock3 size={15} />
                    {Math.floor(
                      (Number(session.duration_seconds) || 0) / 60
                    )} min
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="dashboard-section daily-section">
          <div className="section-heading">
            <div>
      
              <p className="section-description">
                Short activities to help you build a daily learning habit.
              </p>
            </div>
            <span className="section-count">20 MINUTES</span>
          </div>

          <div className="activity-list">
            {activities.map((activity) => {
              const Icon = activity.icon

              return (
                <Link to={activity.title === 'Write about your day' ? '/writing-studio' : activity.href} className="activity-item" key={activity.title} >
                  <div className="activity-icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div className="activity-copy">
                    <strong>{activity.title}</strong>
                    <span>{activity.detail}</span>
                  </div>

                  <div className="activity-duration">
                    <Clock3 size={15} />
                    {activity.duration}
                  </div>

                  <ArrowUpRight className="activity-arrow" size={19} />
                </Link>
              )
            })}
          </div>
        </section>

        <footer className="dashboard-footer">
          <BrandLogo />
          <p>Learn with purpose. Speak with confidence.</p>
          <span>© 2026 FluentVani</span>
        </footer>
      </main>
    </div>
  )
}

export default Dashboard
