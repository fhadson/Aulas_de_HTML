import Styles from './css/sectiontwo.module.css'
import Imagem from '../assets/guitarrinha.jpg'

function Sectiontwo() {
    return (
        <section className={Styles.sectiontwo}>
            <div className={Styles.cards}>
                <img src={Imagem} alt="guitarrinha" />
                <div>
                    <p>Violão Scannia clássico</p>
                    <p>R$ 900,00</p>
                </div>
            </div>

            <div className={Styles.cards}>
                <img src={Imagem} alt="guitarrinha" />
                <div>
                    <p>Violão Scannia clássico</p>
                    <p>R$ 900,00</p>
                </div>
            </div>

            <div className={Styles.cards}>
                <img src={Imagem} alt="guitarrinha" />
                <div>
                    <p>Violão Scannia clássico</p>
                    <p>R$ 900,00</p>
                </div>
            </div>

            <div className={Styles.cards}>
                <img src={Imagem} alt="guitarrinha" />
                <div>
                    <p>Violão Scannia clássico</p>
                    <p>R$ 900,00</p>
                </div>
            </div>
        </section>
    )
}

export default Sectiontwo;