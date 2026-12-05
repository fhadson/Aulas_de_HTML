import Styles from '../componentes/css/forms.module.css'
import What from '../assets/what.jpeg'
import Insta from '../assets/insta.jpeg'
import Face from '../assets/face.jpeg'

function Forms(){


    return(
        <section className={Styles.forms}>
            <div className={Styles.quadros}>
            <form >
            
                <label htmlFor="nome_usuario">Entre com o seu nome</label>
                <input 
                    type="text" 
                    id="nome_usuario"
                    name="nome_usuario" 
                    size="30" 
                    maxLength="30" 
                    required 
                    placeholder="Digite seu nome aqui:"
                />
                <br />

                <label htmlFor="email_usuario">Digite o seu E-mail</label>
                <input 
                    type="email" 
                    id="email_usuario"
                    name="email_usuario" 
                    size="30" 
                    maxLength="30" 
                    required 
                    placeholder="Digite seu melhor E-mail:"
                />
                <br />

                <fieldset style={{ border: 'none', padding: 0, marginTop: '10px' }}>
                    <label htmlFor="comentariotext" className={Styles.comentario}>
                        Escreva seu pedido:
                    </label>
                    <br />
                    <textarea 
                        id="comentariotext" 
                        rows="4" 
                        cols="33"
                        required
                        placeholder="Digite os detalhes do seu pedido aqui..."
                    ></textarea>
                </fieldset>
                <br />

                <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer' }}>Enviar</button>
            </form>
            </div>
            <div className={Styles.net}>
<div className={Styles.divtext}>
     <h1>Acesse também nossas redes sociais:</h1>
      </div>
            <div className={Styles.redesSociais}> 
               
                <img src={What} alt="whatsapp-imagem" />
                <img src={Face} alt="facebook-imagem" />
                <img src={Insta} alt="instagram-imagem" />
           
            </div>
            
  </div>

        </section>
    )
}

export default Forms
