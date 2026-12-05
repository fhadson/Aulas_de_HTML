import  {Link } from 'react-router'
import Styles from './css/header.module.css'


function Header(){
    return(
        <header>
            <navbar>
                <ul>
                    <li><Link to='/'> HOME </Link></li>
                    <li><Link to='/Sectiontwo'>Instrumentos</Link></li>
                    <li><Link to='/Sectionthree' >Quem Somos </Link></li>
                    <li><Link to='/Forms'>Contrato</Link></li>
                </ul>
            </navbar>
        </header>

    )
}
export default Header