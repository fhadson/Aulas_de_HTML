import Styles from './css/footer.module.css'
import Tiktok from '../assets/imagens/tiktok.png'
import Insta from '../assets/imagens/insta.jpeg'
import Whats from '../assets/imagens/what.jpeg'
function Footer (){
    return(
        <section className={Styles.footerMain}>
        <footer>
            <div className={Styles.completo}>
                <div className={Styles.textone}>
                    <h1>Contatos</h1>
                    <p>Rua Tito, 54 - Vila Romana</p>
                    <p>Telefone: (11) 94344-8888</p>
                    <p>Email: Preconceito@gmail.com</p>
                </div>

                <div className={Styles.redesg}>
                    <h1>Redes Sociais</h1>
                    <div className={Styles.redes}>
                    <img src={Tiktok} alt="Tiktok" />
                    <img src={Insta} alt="Instagram" />
                    <img src={Whats} alt="WhatsApp" />

                    </div>

                </div>
            </div>

        </footer>
        </section>
    )
}
export default Footer