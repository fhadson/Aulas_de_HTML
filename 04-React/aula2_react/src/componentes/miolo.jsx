import Styles from './css/miolo.module.css'

import Imagem from '../assets/react.svg'

function Miolo (){
    return(
        <section> 
            <div class={Styles.quadro}>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum culpa veritatis nobis, voluptatum molestiae quam obcaecati nam cupiditate possimus id porro quasi quidem numquam reprehenderit totam sequi fuga nisi molestias?
                </p>

            </div>

            <div class={Styles.quadro}>
                 <img src={Imagem} alt="" />
            </div>
           
        </section>

        
    )


}
export default Miolo