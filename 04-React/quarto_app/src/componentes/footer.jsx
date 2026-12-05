import Styles from './css/footer.module.css'
import What from '../assets/what.jpeg'
import Insta from '../assets/insta.jpeg'
import Face from '../assets/face.jpeg'

function Footer(){
    return(
        <footer>
<div className={Styles.completo}>
    <div className={Styles.texto}>
            
         <h1>Nossa Loja - Instrumentos Musicais</h1>
          
   
            <p> rua Vasco gama,S4 - Lapa</p>
         <p>São Paulo - Brasil</p>
          
         
     </div>
        
    <div className={Styles.redes}>
        <img src={What} alt="WhatsApp" />
      <img src={Insta} alt="Instagram" />
      <img src={Face} alt="Facebook" />
    </div>

 </div>
      
        </footer>
    )
}
export default Footer