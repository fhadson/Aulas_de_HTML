import { BrowserRouter as Router, Routes, Route } from 'react-router'
import './App.css'
import Header from './componentes/header'
import Sectione from './componentes/sectione'
import Sectiontwo from './componentes/sectiontwo'
import Footer from './componentes/footer'
import Sectionthree from './componentes/sectionthree'
import Forms from './componentes/forms'

function App() {

  return (
    <main>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Sectione />} />
          <Route path="/Sectiontwo" element={<Sectiontwo />} />
          <Route path="/Sectionthree" element={<Sectionthree />} />
          <Route path="/Forms" element={<Forms />} />
        </Routes>
        <Footer />
      </Router>
    </main>
  )
}

export default App
