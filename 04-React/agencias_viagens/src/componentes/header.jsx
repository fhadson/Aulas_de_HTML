import { Link } from 'react-router'
import Styles from './css/header.module.css'
import Logo from '../assets/viagens.jpg'
import Lupa from '../assets/lupa.png'

function Header(){
    return(
        <>
            <header>
           <div className={Styles.logo}>
                <img src={Logo} alt="logo de viagens" />
                </div>
         <nav>
                <div className={Styles.menu}>
               <ul>       

                            <li><Link to='/'> Home</Link></li>
                            <li><Link to='/Escocia'>Escócia</Link></li>
                            <li><Link to='/Grand'>Grand Canyon</Link></li>
                            <li><Link to='/Muralha'>Muralha da China</Link></li>
                            <li><Link to='/Aruba'>Aruba</Link></li> 
                </ul>  
                </div>
        </nav>
                <div className={Styles.busca}>
                    <fieldset>

                    </fieldset>
            <img src={Lupa} alt="lupa" />
                    
                </div>
            </header>
          
           





        </>
    )
    
}
export default Header