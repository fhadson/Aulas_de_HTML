import Styles from '../componentes/css/sectionthree.module.css';
 
function Sectionthree(){
    return (
      
        <section className={Styles.sectionthree}> 
             <div className={Styles.quadro}>
               
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.1227824660205!2d-46.69176016394017!3d-23.528085909010297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef8775663b04f%3A0x923835e9005f8309!2sSenac%20Lapa%20Tito!5e0!3m2!1spt-BR!2sbr!4v1790653893261!5m2!1spt-BR!2sbr" 
                    width="600" 
                    height="360" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
             </div>
             
             <div className={Styles.quadro}>
                <div id="texto">
                    <h1>Nossa Loja - Instrumentos Musicais</h1>
                  
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem et rerum at officia esse, debitis similique dolores nisi eligendi omnis necessitatibus cupiditate excepturi sit eaque quaerat iste explicabo aliquid corporis.</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit cumque temporibus doloribus assumenda maxime beatae ipsam nihil laborum, quae placeat porro fuga voluptas hic, repellendus eos, officiis quidem asperiores reprehenderit?</p>
                </div>
            </div>
        </section>
    );
}

export default Sectionthree;
