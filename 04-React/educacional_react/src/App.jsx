import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './componente/navbar.jsx'
import Home from './componente/home.jsx'
import Footer from './componente/footer.jsx'
import Racis from './componente/racismo.jsx'
import Trans from './componente/transfobia.jsx'
import Homo from './componente/homofobia.jsx'
import Misoge from './componente/misogenia.jsx'
import ScrollToTop from "./componente/ScrollToTop.jsx";

function App() {
  return (
    
      <main>
        <BrowserRouter>
        <Navbar/>
         <ScrollToTop />
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/racismo' element={<Racis/>}/>
          <Route path='/transfobia' element={<Trans/>}/>
          <Route path='/homofobia' element={<Homo/>}/>
          <Route path='/misogenia' element={<Misoge/>}/>
        </Routes>
        <Footer/>
        </BrowserRouter>
      </main>
    
  )
}

export default App
