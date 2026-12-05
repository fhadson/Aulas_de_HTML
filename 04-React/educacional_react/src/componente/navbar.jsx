import Styles from './css/navbar.module.css'
import Mao from '../assets/imagens/logoMao.png'
import { Link } from 'react-router-dom'

function Navbar (){
    return(
        <section className={Styles.navMain}>
            <div className={Styles.logoEnav}>
                <img src={Mao} alt="" />
            </div>
        <nav>
            <ul className={Styles.navList}>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/racismo'>Racismo</Link></li>
                <li><Link to='/transfobia'>Transfobia</Link></li>
                <li><Link to='/misogenia'>Misôgenia</Link></li>
                <li><Link to='/homofobia'>Homofobia</Link></li>
    
            </ul>
        </nav>

        </section>
    )
}
export default Navbar