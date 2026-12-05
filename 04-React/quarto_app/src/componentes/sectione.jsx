import Styles from './css/sectione.module.css'
import Imagem from '../assets/loja.jpg'

function Sectione(){
    return(
       
        <section className={Styles.sectione}>
      <div className={Styles.quadrotext}>
        <div id="texto">
        <h1>Nossa Loja- instrumentos Musicais</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem et rerum at officia esse, debitis similique dolores nisi eligendi omnis necessitatibus cupiditate excepturi sit eaque quaerat iste explicabo aliquid corporis.
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit cumque temporibus doloribus assumenda maxime beatae ipsam nihil laborum, quae placeat porro fuga voluptas hic, repellendus eos, officiis quidem asperiores reprehenderit?</p>
        </p>
        </div>
        </div>
          <div className={Styles.quadro}>
            <img src={Imagem} alt="loja guitarra" />
     </div>
        
        </section>
        
    )
}
export default Sectione