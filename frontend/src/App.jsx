import { Routes, Route } from 'react-router'
import { Toaster } from 'react-hot-toast'

import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import NoteDetailPage from './pages/NoteDetailPage'
import About from './pages/About'


const App = () => {
  return (
    <div data-theme="valentine">
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/About" element={<About />} />
        <Route path="/Create" element={<CreatePage />} />
        <Route path="/NoteDetail/:id" element={<NoteDetailPage />} />
      </Routes>

    </div>
  )
}

export default App


