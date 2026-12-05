import Styles from "./css/home.module.css"
import Mala from "../assets/mala.jpg"

function Home() {
    return (
        <>
          <section className={Styles.meio}>
            <img src={Mala} alt="Mala de viagem" />
            <div className={Styles.texto}>
                <h1>Encontre a viagem dos seus sonhos</h1>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique ea, ut cupiditate reprehenderit tempora id laudantium sint explicabo illum nulla perspiciatis nisi sequi provident, et minima. Eius doloremque quia alias.</p>

            </div>

          </section>
        </>
    )
}

export default Home