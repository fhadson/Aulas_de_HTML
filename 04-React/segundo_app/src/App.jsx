
import './App.css'
import Pato1 from './assets/imagens/pato1.gif'
import Pato2 from './assets/imagens/pato2.jpg'
function App() {
  

  return (
    <main>
      <h1>Testando a aplicação no REACT </h1>
      <img src={Pato1} alt="" />
      <img src={Pato2} alt="" />
      <div className="caixa"></div>
    </main>
  )
}

export default App
