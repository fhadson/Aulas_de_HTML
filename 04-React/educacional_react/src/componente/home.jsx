import Styles from './css/home.module.css'
import Racis from '../assets/imagens/racism.png'
import Trans from '../assets/imagens/transfobia.jpg' 
import Homofob from '../assets/imagens/homofoby.jpg'
import Misogenia from '../assets/imagens/misogwenia.jpg'
import Precon from '../assets/imagens/preconceitos.jpg'
import {Link} from 'react-router-dom'

function Home (){
    return(
    <section className={Styles.homeMain}>
    <div className={Styles.textoHome}>
            <h1>Espaço Educacional:
            Preconceitos da sociedade
            </h1>
            </div>

<div className={Styles.textoTwo}>
   <div>
    <h1>Preconceitos</h1>
    <p>
        Preconceito é uma opinião formada de maneira antecipada, sem o devido conhecimento ou reflexão sobre um determinado assunto.
    <hr></hr>
        A pessoa preconceituosa é aquela que emite um julgamento antes de conhecer algo ou alguém. Por causa disso, esse julgamento tende a ser desprovido de fundamento, critério ou racionalidade.
    <hr></hr>
        Geralmente, o preconceito está associado à discriminação e à intolerância em relação às diferenças que existem no mundo.
    <hr></hr>
        A atitude preconceituosa costuma estar associada a   rótulos ou estereótipos que se desenvolveram na sociedade. Esses esterótipos promovem uma visão distorcida sobre um determinado grupo social, podendo motivar atos discriminatórios.
    </p>
    <div className={Styles.mais}><p>veja mais</p></div>
</div>
<div className={Styles.imgTxt}>
    <img src={Precon} alt="" />

</div>

</div>
        <div className={Styles.classesImagens}>
            <div className={Styles.quadros}>
                
                    <Link to='/racismo'>
                    <img src={Racis} alt="" />
                <h1>Racismo</h1>
                </Link>
            </div>
            <div className={Styles.quadros}>
                <Link to='/transfobia'>
                 <img src={Trans} alt="" />
                 <h1>Transfobia</h1>
                 </Link>
            </div>
            <div className={Styles.quadros}>
                <Link to='/homofobia'>
                <img src={Homofob} alt="" />
                 <h1>Homofobia</h1>
                 </Link>
            </div>
            <div className={Styles.quadros}>
                <Link to='/misogenia'>
                <img src={Misogenia} alt="" />
                 <h1>Misogenia</h1>
                 </Link>
            </div>
                 
        </div>
    </section>



    )
}
export default Home