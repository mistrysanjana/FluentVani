
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import WritingStudio from './pages/WritingStudio'
import Profile from './pages/Profile'
import SpeakingStudio from './pages/SpeakingStudio'
import ListeningStudio from './pages/ListeningStudio'
import ChangePassword from './pages/ChangePassword'
import AccountSettings from './pages/AccountSettings'
import GrammarVocabulary from './pages/GrammarVocabulary'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/writing-studio" element={<WritingStudio />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/speaking-studio" element={<SpeakingStudio />} />
        <Route path="/listening-studio" element={<ListeningStudio />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/settings" element={<AccountSettings />} />
        <Route path="/grammar-vocabulary" element={<GrammarVocabulary />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
