import { Routes, Route } from 'react-router'
import { Toaster } from 'react-hot-toast'
import { useState } from 'react'

import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import NoteDetailPage from './pages/NoteDetailPage'
import About from './pages/About'

const App = () => {

  const [tema,setTema] = useState('valentine');

  return (
    <div data-theme={tema}>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<HomePage appsTheme={tema} setAppTheme={setTema}/>} />
        <Route path="/About" element={<About />} />
        <Route path="/Create" element={<CreatePage />} />
        <Route path="/NoteDetail/:id" element={<NoteDetailPage />} />
      </Routes>

    </div>
  )
}

export default App


