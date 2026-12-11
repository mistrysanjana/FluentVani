import { useEffect, useMemo, useRef, useState } from 'react'
import {
  saveListeningSession,
  getListeningSessions,
  deleteListeningSession,
  getSavedListeningWords,
  saveListeningWord,
  deleteListeningWord,
  getDailyListeningProgress,
  completeDailyListeningChallenge
} from '../services/listeningService'
import {
  ArrowLeft, Headphones, Play, Pause, RotateCcw, SkipBack, SkipForward,
  Volume2, BookOpen, FileText, ClipboardCheck, Languages, Mic, History,
  Bookmark, Trash2, CheckCircle2, AlertCircle, Sparkles, Clock, ChevronDown,
} from 'lucide-react'
import './ListeningStudio.css'
import DashboardSidebar from '../components/DashboardSidebar'

const topicOptions = [
  'Everyday conversations', 'Job interview', 'Office meeting', 'College life',
  'Travel and airport', 'Restaurant', 'Shopping', 'Hotel check-in',
  'Customer service', 'Technology', 'Environment', 'Health and wellness',
  'A short story', 'Education', 'News and current affairs',
]

const passageLibrary = {
  'Everyday conversations': {
    title: 'Making weekend plans',
    level: 'Beginner',
    text: 'Hi Maya, do you have any plans for this weekend? I am thinking about visiting the new bookshop near the park. That sounds lovely. What time would you like to go? How about Saturday morning, around ten? Perfect. We can meet outside the coffee shop and walk there together. Great idea. I also want to find a book for my English class. I can help you choose one. After that, would you like to have lunch? Yes, that would be nice. Let us meet at ten on Saturday.',
  },
  'Job interview': {
    title: 'A first job interview',
    level: 'Intermediate',
    text: 'Good morning, and thank you for inviting me today. Could you tell me a little about yourself? Certainly. I recently completed my computer science coursework, and I have been building small web applications to improve my practical skills. What interests you about this role? I enjoy solving technical problems and learning how software systems work in real environments. I am also comfortable working with a team and asking questions when I need clarification. What would you say is one of your strengths? I learn new tools quickly, and I try to communicate clearly when I work with others.',
  },
  'Office meeting': {
    title: 'Planning a team project',
    level: 'Intermediate',
    text: 'Good morning, everyone. Today we need to agree on the main tasks for the product launch. I suggest that we divide the work into design, development, and testing. That makes sense. Can we review the deadlines first? The design draft should be ready by Wednesday, and development can begin on Thursday. I would like to add a short testing period before the final release. Absolutely. Let us schedule a review meeting for Monday so that we can discuss any problems early.',
  },
  'College life': {
    title: 'Preparing for a presentation',
    level: 'Beginner',
    text: 'Are you ready for our presentation tomorrow? Almost. I have finished the slides, but I still need to practise speaking. We should meet in the library this evening. That is a good idea. I can check the slides while you practise your introduction. Thank you. I am a little nervous about speaking in front of the class. Do not worry. You know the topic well, and a little practice will help you feel more confident.',
  },
  'Travel and airport': {
    title: 'At the airport information desk',
    level: 'Intermediate',
    text: 'Excuse me, could you tell me where the international departures area is? Certainly. Please go straight ahead and take the escalator to the upper floor. Thank you. How early should I arrive at the gate? Boarding usually begins forty minutes before departure, but please check the screens for updates. Is there a place to refill my water bottle? Yes, there is a drinking water station next to gate twelve. Thank you for your help.',
  },
  'Restaurant': {
    title: 'Ordering lunch',
    level: 'Beginner',
    text: 'Hello. Are you ready to order? Yes, please. I would like the vegetable sandwich and a glass of water. Would you like anything else? Could I also have a small salad? Of course. Would you prefer the dressing on the side? Yes, please. How long will the order take? It should be ready in about ten minutes. Thank you. You are welcome.',
  },
  'Shopping': {
    title: 'Choosing a jacket',
    level: 'Beginner',
    text: 'Excuse me, do you have this jacket in a medium size? Let me check for you. Yes, we have one in blue and one in black. Could I try the blue one, please? Certainly. The changing room is just over there. It fits well, but I would like to compare the price with the black one. They are both the same price. I will take the blue one, thank you.',
  },
  'Hotel check-in': {
    title: 'Checking into a hotel',
    level: 'Intermediate',
    text: 'Good evening. I have a reservation under the name Patel. Welcome. May I see your identification, please? Certainly. Is breakfast included in the booking? Yes, breakfast is served from seven until ten in the dining room. What time is check-out tomorrow? Check-out is at eleven in the morning. Here is your room key. Your room is on the fourth floor, and the lift is to your left.',
  },
  'Customer service': {
    title: 'Calling customer support',
    level: 'Intermediate',
    text: 'Hello, I am calling because my internet connection keeps dropping. I am sorry to hear that. When did the problem begin? It started yesterday evening, and restarting the router did not help. I can guide you through a few checks. First, please make sure the cable is firmly connected. I have checked it, and it seems fine. Thank you. I will run a line test from our side now.',
  },
  'Technology': {
    title: 'Learning a new tool',
    level: 'Advanced',
    text: 'Learning a new software tool is easier when you approach it with a clear goal. Instead of trying every feature at once, identify one task you want to complete. Read the documentation, follow a small example, and then adapt it to your own project. When something fails, examine the error message and change one thing at a time. This method builds understanding and makes it easier to remember what you have learned.',
  },
  'Environment': {
    title: 'Small actions for a cleaner city',
    level: 'Intermediate',
    text: 'A cleaner city depends on many small decisions made by its residents. People can reduce waste by carrying reusable bags, sorting household rubbish, and avoiding products with unnecessary packaging. Local communities can also organise clean-up events and encourage businesses to recycle. These actions do not solve every environmental problem, but they create better habits and show that shared spaces are everyone’s responsibility.',
  },
  'Health and wellness': {
    title: 'Building a healthy routine',
    level: 'Beginner',
    text: 'A healthy routine does not need to be complicated. Try to sleep at a regular time, drink water throughout the day, and include some movement in your schedule. Choose meals that give you energy, and take short breaks when you study or work. Small habits are easier to maintain than sudden changes. Over time, these choices can support your general well-being.',
  },
  'A short story': {
    title: 'The helpful neighbour',
    level: 'Beginner',
    text: 'On a rainy afternoon, Ravi noticed that his elderly neighbour was carrying several heavy bags. He quickly walked over and offered to help. The neighbour smiled and thanked him. As they reached the front door, Ravi noticed a small package on the steps. It had been left in the rain. He picked it up and placed it safely inside. The neighbour invited him in for tea, and they spent the afternoon talking.',
  },
  'Education': {
    title: 'Learning beyond the classroom',
    level: 'Intermediate',
    text: 'Education is not limited to lessons in a classroom. Students learn when they ask questions, work on projects, discuss ideas, and reflect on mistakes. Practical activities can connect theory with real situations. Teachers provide guidance, but learners also need curiosity and consistent effort. A useful learning habit is to explain a new idea in your own words and then use it in a small example.',
  },
  'News and current affairs': {
    title: 'Why public transport matters',
    level: 'Advanced',
    text: 'Reliable public transport can make cities more accessible and reduce the number of private vehicles on busy roads. When buses and trains are frequent, affordable, and well connected, more people can travel without driving. This may reduce congestion and improve access to education and employment. However, successful transport systems also require careful planning, regular maintenance, and attention to the needs of passengers with disabilities.',
  },
}

const formatTime = (seconds) => {
  const safe = Math.max(0, Math.floor(seconds || 0))
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, '0')}`
}

const wordsOf = (text) => text.trim().split(/\s+/).filter(Boolean)
const normalise = (word) => word.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '')

function buildQuestions(text) {
  const sentences = text.match(/[^.!?]+[.!?]?/g)?.map(s => s.trim()).filter(Boolean) || []
  const first = sentences[0] || text
  const keyWords = wordsOf(text).map(w => w.replace(/[.,!?]/g, '')).filter(w => w.length > 5)
  const answer = keyWords[0] || 'listening'
  return [
    { question: 'What is the passage mainly about?', options: [first.slice(0, 72), 'A completely unrelated event', 'A list of instructions', 'A historical battle'], correct: 0, explanation: 'The opening sentence introduces the main situation or idea.' },
    { question: 'Which word appears in the passage?', options: [answer, 'spaceship', 'volcanoes', 'telescope'], correct: 0, explanation: `The word “${answer}” is included in the passage.` },
    { question: 'How should you listen to understand details?', options: ['Pay attention to the context and key information', 'Ignore the speaker', 'Only listen to the final word', 'Skip the entire passage'], correct: 0, explanation: 'Context and key details help listeners understand meaning.' },
  ]
}

function getVocabulary(text) {
  const stop = new Set('about after again also and are because been before being between could does doing down each from have here how into just more most much only other our out over same should some such than that their them then there these they this through time very want well were what when where which while will with would your'.split(' '))
  return [...new Set(wordsOf(text).map(w => normalise(w)).filter(w => w.length > 6 && !stop.has(w)))].slice(0, 8)
}

export default function ListeningStudio() {
  const [topic, setTopic] = useState(topicOptions[0])
  const [level, setLevel] = useState('Beginner')
  const [durationChoice, setDurationChoice] = useState('1–2 minutes')
  const [accent, setAccent] = useState('US English')
  const [format, setFormat] = useState('Natural conversation')
  const [passage, setPassage] = useState(passageLibrary[topicOptions[0]])
  const [transcriptVisible, setTranscriptVisible] = useState(false)
  const [activeTab, setActiveTab] = useState(() => sessionStorage.getItem('fluentvani-active-tab') || 'listen')
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [volume, setVolume] = useState(1)
  const [progress, setProgress] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizResult, setQuizResult] = useState(null)
  const [dictation, setDictation] = useState('')
  const [dictationResult, setDictationResult] = useState(null)
  const [sessions, setSessions] = useState([])
  const [savedWords, setSavedWords] = useState([])
  const [message, setMessage] = useState('')
  const [historyLoading, setHistoryLoading] = useState(true)
  const [bookmarked, setBookmarked] = useState(false)
  const [dailyDone, setDailyDone] = useState(false)
  const [recordings, setRecordings] = useState([])
  const [recording, setRecording] = useState(false)
  const [recordingUrl, setRecordingUrl] = useState('')
  const speechRef = useRef(null)
  const intervalRef = useRef(null)
  const audioRef = useRef(null)
  const recognitionRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const streamRef = useRef(null)
  const chunksRef = useRef([])
  const durationRef = useRef(0)

  const questions = useMemo(() => buildQuestions(passage.text), [passage.text])
  const vocabulary = useMemo(() => getVocabulary(passage.text), [passage.text])
  const estimatedDuration = Math.max(20, Math.round(wordsOf(passage.text).length / 2.2))
  const currentTime = Math.round((progress / 100) * estimatedDuration)

  
useEffect(() => {
    let alive = true

    ;(async () => {
      try {
        const [history, words, dailyProgress] = await Promise.all([
          getListeningSessions(),
          getSavedListeningWords(),
          getDailyListeningProgress()
        ])

        if (alive) {
          setSessions(
            history.map(row => ({
              id: row.id,
              topic: row.topic,
              level: row.level,
              accent: row.accent,
              format: row.content_format,
              durationChoice: row.duration_choice,
              title: row.title,
              text: row.passage_text,
              quizResult: row.quiz_result,
              dictationResult: row.dictation_result,
              completed: row.completed,
              bookmarked: row.bookmarked,
              createdAt: row.created_at
            }))
          )

          setSavedWords(
            words.map(item => ({
              id: item.id,
              word: item.word
            }))
          )

          const today = new Date()
          const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0')
          ].join('-')

          console.log('Daily progress from database:', dailyProgress)
          console.log('Completed date type:', typeof dailyProgress[0]?.completed_date)
          console.log('Today:', todayString)

          setDailyDone(
            dailyProgress.some(
              item => String(item.completed_date).slice(0, 10) === todayString
            )
          )
        }
      } catch (error) {
        console.error('Could not load listening data:', error)

        if (alive) {
          setMessage('Could not load your listening data. Please try again.')
        }
      } finally {
        if (alive) setHistoryLoading(false)
      }
    })()

    return () => {
      alive = false
      window.speechSynthesis?.cancel()
      clearInterval(intervalRef.current)
      if (recognitionRef.current) recognitionRef.current.stop()
      if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop())
      if (recordingUrl) URL.revokeObjectURL(recordingUrl)
    }
  }, [])

  useEffect(() => {
    sessionStorage.setItem('fluentvani-active-tab', activeTab)
  }, [activeTab])


  useEffect(() => {
    durationRef.current = estimatedDuration
  }, [estimatedDuration])

  const stopSpeech = () => {
    window.speechSynthesis?.cancel()
    clearInterval(intervalRef.current)
    setIsPlaying(false)
  }

  const speakText = (text, startAt = 0) => {
    if (!('speechSynthesis' in window)) {
      setMessage('Audio playback is not supported by this browser.')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    const voices = window.speechSynthesis.getVoices()
    const wanted = accent === 'British English' ? /en-GB/i : accent === 'Indian English' ? /en-IN/i : /en-US/i
    utterance.voice = voices.find(v => wanted.test(v.lang)) || voices.find(v => /^en/i.test(v.lang)) || null
    utterance.rate = speed
    utterance.volume = volume
    utterance.onstart = () => setIsPlaying(true)
    utterance.onend = () => { setIsPlaying(false); setProgress(100); clearInterval(intervalRef.current) }
    utterance.onerror = () => { setIsPlaying(false); clearInterval(intervalRef.current) }
    speechRef.current = utterance
    window.speechSynthesis.speak(utterance)
    setIsPlaying(true)
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setProgress(p => Math.min(99, p + (100 / Math.max(estimatedDuration, 1))))
    }, 1000 / speed)
  }

  const togglePlayback = () => {
    if (isPlaying) {
      window.speechSynthesis.pause()
      clearInterval(intervalRef.current)
      setIsPlaying(false)
    } else if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume()
      setIsPlaying(true)
      intervalRef.current = setInterval(() => setProgress(p => Math.min(99, p + (100 / Math.max(estimatedDuration, 1)))), 1000 / speed)
    } else {
      if (progress >= 99) setProgress(0)
      speakText(passage.text)
    }
  }

  const seekBy = (seconds) => {
    const next = Math.max(0, Math.min(estimatedDuration, currentTime + seconds))
    setProgress((next / estimatedDuration) * 100)
    stopSpeech()
    // Browser speech synthesis cannot seek inside an utterance; replay from the beginning.
    setMessage('Seeking is approximate with browser-generated speech. Playback will restart from the beginning.')
  }

  const generatePassage = () => {
    stopSpeech()
    const base = passageLibrary[topic] || passageLibrary['Everyday conversations']
    setPassage({ ...base, level, title: base.title })
    setProgress(0)
    setTranscriptVisible(false)
    setQuizAnswers({})
    setQuizResult(null)
    setDictation('')
    setDictationResult(null)
    setMessage('A listening passage is ready. Playback uses your browser’s speech engine.')
  }


  const submitQuiz = async () => {
    const correct = questions.reduce(
      (sum, q, i) => sum + (Number(quizAnswers[i]) === q.correct ? 1 : 0),
      0
    )

    setQuizResult({
      correct,
      total: questions.length,
      percent: Math.round((correct / questions.length) * 100)
    })

    try {
      await completeDailyListeningChallenge()
      setDailyDone(true)
    } catch (error) {
      console.error('Could not save daily challenge progress:', error)
      setMessage('Quiz completed, but daily progress could not be saved.')
    }
  }


  const submitDictation = () => {
    const expected = wordsOf(passage.text).map(normalise)
    const actual = wordsOf(dictation).map(normalise)
    let matches = 0
    const missing = []
    const extra = []
    const incorrect = []
    let i = 0
    let j = 0
    while (i < expected.length && j < actual.length) {
      if (expected[i] === actual[j]) { matches++; i++; j++ }
      else if (expected.slice(i + 1, i + 3).includes(actual[j])) missing.push(expected[i++])
      else if (actual.slice(j + 1, j + 3).includes(expected[i])) extra.push(actual[j++])
      else { incorrect.push({ typed: actual[j], expected: expected[i] }); i++; j++ }
    }
    while (i < expected.length) missing.push(expected[i++])
    while (j < actual.length) extra.push(actual[j++])
    const accuracy = Math.round((matches / Math.max(expected.length, actual.length, 1)) * 100)
    setDictationResult({ accuracy, missing, extra, incorrect })
  }

  
  const saveCurrentSession = async () => {
    try {
      const saved = await saveListeningSession({
        topic,
        level,
        accent,
        format,
        durationChoice,
        title: passage.title,
        text: passage.text,
        quizResult,
        dictationResult,
        completed: Boolean(quizResult),
        bookmarked
      })

      const newSession = {
        id: saved.id,
        topic: saved.topic,
        level: saved.level,
        accent: saved.accent,
        format: saved.content_format,
        durationChoice: saved.duration_choice,
        title: saved.title,
        text: saved.passage_text,
        quizResult: saved.quiz_result,
        dictationResult: saved.dictation_result,
        completed: saved.completed,
        bookmarked: saved.bookmarked,
        createdAt: saved.created_at
      }

      setSessions(prev => [newSession, ...prev])
      setMessage('Listening session saved successfully!')
    } catch (error) {
      console.error('Could not save listening session:', error)
      setMessage('Unable to save listening session. Please try again.')
    }
  }


  const openSavedSession = (session) => {
    stopSpeech()
    setTopic(session.topic)
    setLevel(session.level)
    setAccent(session.accent || 'US English')
    setFormat(session.format || 'Natural conversation')
    setPassage({ title: session.title, text: session.text, level: session.level })
    setQuizResult(session.quizResult || null)
    setDictationResult(session.dictationResult || null)
    setProgress(0)
    setActiveTab('listen')
    setMessage('Saved session loaded.')
  }

  const deleteSavedSession = async (id) => {
    try {
      await deleteListeningSession(id)

      setSessions(prev => prev.filter(session => session.id !== id))
      setMessage('Listening session deleted successfully!')
    } catch (error) {
      console.error('Could not delete listening session:', error)
      setMessage('Unable to delete listening session. Please try again.')
    }
  }

  
  const saveWord = async (word) => {
    try {
      const savedWord = await saveListeningWord(word)

      if (savedWord) {
        setSavedWords(prev => {
          if (prev.some(item => item.word === savedWord.word)) {
            return prev
          }

          return [...prev, {
            id: savedWord.id,
            word: savedWord.word
          }]
        })

        setMessage(`"${word}" saved to your vocabulary!`)
      }
    } catch (error) {
      console.error('Could not save vocabulary word:', error)
      setMessage('Unable to save this word. Please try again.')
    }
  }


  const speakWord = (word) => {
    window.speechSynthesis?.cancel()
    const utterance = new SpeechSynthesisUtterance(word)
    utterance.rate = 0.85
    window.speechSynthesis?.speak(utterance)
  }

  const startShadowRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setMessage('Microphone recording is not supported in this browser.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      chunksRef.current = []
      const recorder = new MediaRecorder(stream)
      mediaRecorderRef.current = recorder
      recorder.ondataavailable = event => { if (event.data.size) chunksRef.current.push(event.data) }
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        const url = URL.createObjectURL(blob)
        setRecordings(prev => [...prev, { id: crypto.randomUUID(), url, createdAt: Date.now() }])
        stream.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }
      recorder.start()
      setRecording(true)
    } catch (error) {
      console.error(error)
      setMessage('Microphone permission was denied or unavailable.')
    }
  }

  const stopShadowRecording = () => {
    if (mediaRecorderRef.current?.state === 'recording') mediaRecorderRef.current.stop()
    setRecording(false)
  }

  const renderListen = () => (
    <div className="listening-panel">
      <div className="listening-passage-heading">
        <div><span className="listening-eyebrow">YOUR LISTENING PASSAGE</span><h2>{passage.title}</h2><p>{topic} · {level} · {accent}</p></div>
        <button className={`listening-icon-button ${bookmarked ? 'is-active' : ''}`} onClick={() => setBookmarked(v => !v)} title="Bookmark passage"><Bookmark size={18} /></button>
      </div>
      <div className="listening-player">
        <div className="listening-player-top"><span><AudioLinesIcon /> Audio player</span><span>{formatTime(currentTime)} / {formatTime(estimatedDuration)}</span></div>
        <input aria-label="Audio progress" className="listening-progress" type="range" min="0" max="100" value={progress} onChange={e => { stopSpeech(); setProgress(Number(e.target.value)) }} />
        <div className="listening-player-controls">
          <button onClick={() => { stopSpeech(); setProgress(0); speakText(passage.text) }} title="Replay"><RotateCcw /></button>
          <button onClick={() => seekBy(-10)} title="Back 10 seconds"><SkipBack /><small>10</small></button>
          <button className="listening-play-button" onClick={togglePlayback} title={isPlaying ? 'Pause' : 'Play'}>{isPlaying ? <Pause /> : <Play />}</button>
          <button onClick={() => seekBy(10)} title="Forward 10 seconds"><SkipForward /><small>10</small></button>
          <label className="listening-speed">Speed <select value={speed} onChange={e => setSpeed(Number(e.target.value))}><option value="0.5">0.5x</option><option value="0.75">0.75x</option><option value="1">1x</option><option value="1.25">1.25x</option><option value="1.5">1.5x</option><option value="2">2x</option></select></label>
        </div>
        <div className="listening-volume"><Volume2 size={17} /><input aria-label="Volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={e => setVolume(Number(e.target.value))} /></div>
      </div>
      <div className="listening-transcript-card">
        <div className="listening-card-heading"><div><FileText size={18} /><h3>Transcript</h3></div><button className="listening-text-button" onClick={() => setTranscriptVisible(v => !v)}>{transcriptVisible ? 'Hide transcript' : 'Reveal transcript'}</button></div>
        {transcriptVisible ? <><p className="listening-transcript-text">{passage.text}</p><button className="listening-text-button" onClick={() => navigator.clipboard?.writeText(passage.text).then(() => setMessage('Transcript copied.')).catch(() => setMessage('Could not copy transcript.'))}>Copy transcript</button></> : <p className="listening-muted">The transcript is hidden. Listen first, then reveal it when you are ready.</p>}
      </div>
    </div>
  )
return (
  <div className="dashboard-page">
    <DashboardSidebar />

    <div className="listening-studio-page">
      <main className="listening-studio-main">
        <section className="listening-hero">
          <div><span className="listening-eyebrow"> BUILD YOUR LISTENING SKILLS</span><h1>Listening Studio</h1><p>Listen carefully, understand naturally, and grow your English confidence.</p></div>
          <div className="listening-hero-icon"><Headphones size={34} /></div>
        </section>

        <section className="listening-generator">
          <div className="listening-section-title"><div><span className="listening-eyebrow">PERSONALISED PRACTICE</span><h2>Create a listening session</h2></div></div>
          <div className="listening-form-grid">
            <label>Topic<select value={topic} onChange={e => setTopic(e.target.value)}>{topicOptions.map(item => <option key={item}>{item}</option>)}</select></label>
            <label>Difficulty<select value={level} onChange={e => setLevel(e.target.value)}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
            <label>Audio duration<select value={durationChoice} onChange={e => setDurationChoice(e.target.value)}><option>1–2 minutes</option><option>3–5 minutes</option><option>5–8 minutes</option></select></label>
            <label>Accent<select value={accent} onChange={e => setAccent(e.target.value)}><option>US English</option><option>British English</option><option>Indian English</option></select></label>
            <label>Content format<select value={format} onChange={e => setFormat(e.target.value)}><option>Natural conversation</option><option>Story</option><option>Interview</option><option>Informative passage</option></select></label>
          </div>
          <div className="listening-generator-footer"><p><Clock size={15} /> Estimated audio length: {formatTime(estimatedDuration)}</p><button className="listening-primary-button" onClick={generatePassage}><Sparkles size={17} /> Generate listening passage</button></div>
          <p className="listening-note">This starter version uses built-in sample passages and your browser’s speech engine. Connect a backend AI/TTS service for truly generated passages and natural accent audio.</p>
        </section>

        <nav className="listening-tabs" aria-label="Listening studio sections">
          {[['listen', Headphones, 'Listen'], ['quiz', ClipboardCheck, 'Comprehension'], ['dictation', FileText, 'Dictation'], ['vocabulary', Languages, 'Vocabulary'], ['shadow', Mic, 'Shadowing'], ['history', History, 'History']].map(([id, Icon, label]) => <button key={id} className={activeTab === id ? 'active' : ''} onClick={() => setActiveTab(id)}><Icon size={17} />{label}</button>)}
        </nav>

        {message && <div className="listening-message" role="status"><AlertCircle size={16} />{message}<button onClick={() => setMessage('')} aria-label="Dismiss message">×</button></div>}

        {activeTab === 'listen' && renderListen()}

        {activeTab === 'quiz' && <section className="listening-panel"><div className="listening-section-title"><div><span className="listening-eyebrow">CHECK YOUR UNDERSTANDING</span><h2>Comprehension test</h2></div><span className="listening-step-label">STEP 02</span></div><p className="listening-muted">Answer these questions after listening to the passage.</p><div className="listening-questions">{questions.map((q, i) => <div className="listening-question" key={q.question}><h3>{i + 1}. {q.question}</h3>{q.options.map((option, j) => <label className="listening-option" key={option}><input type="radio" name={`question-${i}`} checked={String(quizAnswers[i]) === String(j)} onChange={() => { setQuizAnswers(prev => ({ ...prev, [i]: j })); setQuizResult(null) }} />{option}</label>)}{quizResult && <p className={Number(quizAnswers[i]) === q.correct ? 'listening-correct' : 'listening-incorrect'}>{Number(quizAnswers[i]) === q.correct ? 'Correct. ' : `Correct answer: ${q.options[q.correct]}. `}{q.explanation}</p>}</div>)}</div><button className="listening-primary-button" onClick={submitQuiz} disabled={Object.keys(quizAnswers).length !== questions.length}>Submit answers</button>{quizResult && <div className="listening-result"><CheckCircle2 /><strong>{quizResult.correct}/{quizResult.total} correct · {quizResult.percent}% accuracy</strong><span>{quizResult.percent >= 70 ? 'Good work. Keep practising with new topics.' : 'Replay the passage and focus on the key details.'}</span></div>}</section>}

        {activeTab === 'dictation' && <section className="listening-panel"><div className="listening-section-title"><div><span className="listening-eyebrow">TRAIN YOUR EAR</span><h2>Dictation practice</h2></div><span className="listening-step-label">STEP 03</span></div><p className="listening-muted">Listen without looking at the transcript, then type what you hear.</p><button className="listening-secondary-button" onClick={() => { stopSpeech(); setProgress(0); speakText(passage.text) }}><Play size={16} /> Play audio</button><textarea className="listening-dictation-input" value={dictation} onChange={e => { setDictation(e.target.value); setDictationResult(null) }} placeholder="Type the words you hear..." rows={7} /><button className="listening-primary-button" onClick={submitDictation} disabled={!dictation.trim()}>Check dictation</button>{dictationResult && <div className="listening-result listening-dictation-result"><strong>{dictationResult.accuracy}% word accuracy</strong><p>Missing: {dictationResult.missing.join(', ') || 'None'}</p><p>Extra: {dictationResult.extra.join(', ') || 'None'}</p><p>Possible word differences: {dictationResult.incorrect.map(x => `${x.typed} → ${x.expected}`).join(', ') || 'None'}</p><button className="listening-text-button" onClick={() => setTranscriptVisible(v => !v)}>{transcriptVisible ? 'Hide correct transcript' : 'Show correct transcript'}</button>{transcriptVisible && <p>{passage.text}</p>}</div>}</section>}

        {activeTab === 'vocabulary' && ( <section className="listening-panel"> <div className="listening-section-title"> <div> <span className="listening-eyebrow">GROW YOUR WORD BANK</span> <h2>Key vocabulary</h2> </div> </div> <p className="listening-muted"> Useful longer words found in this passage. Definitions are concise starter hints; check a dictionary for full context. </p> <div className="listening-vocab-list"> {vocabulary.map(word => { const isSaved = savedWords.some(item => item.word === word)
         return ( <div className="listening-vocab-item" key={word}> <div> <strong>{word}</strong> <span>Tap the speaker to hear pronunciation.</span> </div> <button onClick={() => speakWord(word)} title={`Hear ${word}`}> <Volume2 size={17} /> </button> <button onClick={() => saveWord(word)} disabled={isSaved} >
              {isSaved ? 'Saved' : 'Save word'}
                        </button>
                      </div>
                    )
                  })}
                </div>

                <h3 className="listening-subheading">
                  My saved words ({savedWords.length})
                </h3>

                <div className="listening-chip-list">
                  {savedWords.map(item => (
                    <span key={item.id}>
                      {item.word}
                      <button
                        onClick={async () => {
                          try {
                            await deleteListeningWord(item.id)
                            setSavedWords(prev =>
                              prev.filter(word => word.id !== item.id)
                            )
                            setMessage(`"${item.word}" removed from your vocabulary.`)
                          } catch (error) {
                            console.error('Could not delete saved word:', error)
                            setMessage('Unable to remove this word. Please try again.')
                          }
                        }}
                        aria-label={`Remove ${item.word}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </section>
            )}


        {activeTab === 'shadow' && <section className="listening-panel"><div className="listening-section-title"><div><span className="listening-eyebrow">SPEAK ALONG</span><h2>Shadow listening</h2></div></div><p className="listening-muted">Play a sentence, repeat it aloud, and record yourself to review your speaking.</p><div className="listening-shadow-sentences">{(passage.text.match(/[^.!?]+[.!?]?/g) || []).map((sentence, i) => <div key={`${i}-${sentence}`}><span>{i + 1}</span><p>{sentence.trim()}</p><button onClick={() => speakText(sentence.trim())}><Play size={16} /> Play</button></div>)}</div><div className="listening-record-controls">{recording ? <button className="listening-danger-button" onClick={stopShadowRecording}>Stop recording</button> : <button className="listening-primary-button" onClick={startShadowRecording}><Mic size={16} /> Record my voice</button>}<span>{recording ? 'Recording…' : 'Microphone access is requested only when you start recording.'}</span></div>{recordings.map((item, i) => <div className="listening-recording-item" key={item.id}><span>Recording {i + 1}</span><audio controls src={item.url} /><button onClick={() => { URL.revokeObjectURL(item.url); setRecordings(prev => prev.filter(r => r.id !== item.id)) }}><Trash2 size={16} /></button></div>)}</section>}

        {activeTab === 'history' && <section className="listening-panel"><div className="listening-section-title"><div><span className="listening-eyebrow">YOUR PRACTICE</span><h2>Listening history</h2></div></div>{historyLoading ? <p className="listening-muted">Loading saved sessions…</p> : sessions.length === 0 ? <p className="listening-muted">No saved sessions yet. Save a session after practising to see it here.</p> : <div className="listening-history-list">{sessions.map(session => <div className="listening-history-item" key={session.id}><div><strong>{session.title}</strong><span>{session.topic} · {new Date(session.createdAt).toLocaleString()}</span>{session.quizResult && <small>Quiz score: {session.quizResult.percent}%</small>}</div><button onClick={() => openSavedSession(session)}>Open</button><button onClick={() => deleteSavedSession(session.id)} title="Delete"><Trash2 size={16} /></button></div>)}</div>}</section>}

        <div className="listening-bottom-actions"><button className="listening-secondary-button" onClick={saveCurrentSession}><Bookmark size={16} /> Save session</button><span>{dailyDone ? 'Daily listening challenge completed today' : 'Complete the comprehension test to mark today’s challenge'}</span></div>
      </main>
    </div>
    </div>
  )
}

function AudioLinesIcon() {
  return <span className="listening-audio-glyph"><i /><i /><i /><i /><i /></span>
}
