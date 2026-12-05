import Styles from './css/rodape.module.css'
import Face from '../assets/face.jpeg'
import Insta from '../assets/insta.jpeg'
import Whats from '../assets/What.jpeg'

function Rodape() {
  return (
    <footer>
        <div className={Styles.completo}>
      <div className={Styles.textone}>
        <h1>Contatos</h1>
        <p>Rua Tito, 54 - Vila Romana</p>
        <p>Telefone: (11) 94344-8888</p>
        <p>Email: agencia_viagens@gmail.com</p>
      </div>

    <div className={Styles.redesg}>
    <h1>Redes Sociais</h1>
      <div className={Styles.redes}>
        <img src={Face} alt="Facebook" />
        <img src={Insta} alt="Instagram" />
        <img src={Whats} alt="WhatsApp" />
      </div>

   </div>
   </div>

    </footer>
  )
}

export default Rodape