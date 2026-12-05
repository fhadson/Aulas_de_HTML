<<<<<<< Updated upstream
import {BrowserRouter as Router, Routes, Route} from 'react-router'
=======
>>>>>>> Stashed changes

import './App.css'
import Header from './componentes/header'
import Home from './componentes/home'
import Rodape from './componentes/rodape'
import Escocia from './componentes/escocia'
import Grand from './componentes/grand'
import Muralha from './componentes/muralha'
import Aruba from './componentes/aruba'

function App() {
<<<<<<< Updated upstream
  

  return (
    <main>
      <Router>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Escocia' element={<Escocia/>} />
          <Route path='/Grand' element={<Grand/>} />
          <Route path='/Muralha' element={<Muralha/>} />
          <Route path='/Aruba' element={<Aruba/>} />
        </Routes>
        <Rodape/>
      </Router>
    </main>
=======
 
  return (
    <>
      
    </>
>>>>>>> Stashed changes
  )
}

export default App
