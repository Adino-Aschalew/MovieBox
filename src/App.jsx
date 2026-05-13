import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Home from './pages/Home'
import Movie from './pages/Movie'
import Tv from './pages/Tv'
import './App.css'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movie />} />
        <Route path='/series' element={<Tv />} />
      </Routes>
    </Router>
  )
}

export default App
