import Styles from './css/homofoia.module.css'
import ImgMain from '../assets/imagens/homof.jpg'
import GraficoHomo from '../assets/imagens/graficoHomo.png'

function Homo(){
    return(
        <section className={Styles.ho}>
            <div className={Styles.imgPrin}>
                <img src={ImgMain} alt="quatro pessoas do genero homossexual abraçadas uma do lado da outra." />
            </div>
            <div className={Styles.textoPrin}>
                  <h1>Homofobia</h1>
                  <hr></hr>
                <p>
               <b> A homofobia</b> é definida como uma série de atitudes e sentimentos negativos, como aversão, repugnância, medo e agressão, contra indivíduos que se identificam como Originalmente,lésbicas, gays, bissexuais, transexuais e travestis.Originalmente, o termo referia-se ao preconceito contra pessoas que sentem atração pelo mesmo sexo, mas atualmente abrange discriminações contra toda a comunidade LGBTQIA+.
                </p>
                <hr></hr>
                <p>
                A homofobia pode se manifestar de várias formas, incluindo violência física ou verbal, discriminação no ambiente de trabalho e rejeição familiar. <b>As principais causas</b> da homofobia são a heteronormatividade, a sociedade machista e patriarcal, e a ignorância sobre sexo e gênero. A homofobia tem raízes profundas nas religiões abraâmicas, que historicamente condenaram a homossexualidade. No século XIX, a medicina e a psicologia classificaram a homossexualidade como uma doença, reforçando os preconceitos existentes.
                </p>
                <hr></hr>
                <p>
                    <b>O Dia Internacional de Combate à Homofobia</b> é celebrado em 17 de maio. A escolha dessa data remonta a 1990, quando a Organização Mundial da Saúde (OMS) retirou a homossexualidade da Classificação Internacional de Doenças (CID), reconhecendo que ela não é um transtorno mental.
                </p>
                <h1>Homofobia é crime?</h1>
                <hr></hr>
                <p>
                    <b>Sim</b>, a homofobia é considerada crime em várias partes do mundo, incluindo o Brasil, onde ela foi equiparada ao crime de racismo, em 2019, pelo Supremo Tribunal Federal (STF). A decisão foi tomada devido à omissão do Congresso Nacional em aprovar uma lei específica sobre o tema.
                    <hr></hr>
                    Com isso, no Brasil, atos de homofobia podem ser punidos com base na Lei do Racismo (lei nº 7.716/1989). As penas variam de um a cinco anos de reclusão, dependendo da gravidade e da forma como o ato homofóbico é cometido, sendo inafiançáveis e imprescritíveis. A criminalização da homofobia varia de país para país, com diferentes legislações e graus de punição.
                    <hr></hr>

                    Entretanto, outros países fazem exatamente o contrário. Em 69 países, a homossexualidade ainda é criminalizada; em 11 deles, a pena pode ser a morte, por exemplo:
                    Irã, Arábia Saudita, Iêmen, Nigéria, Mauritânia e Brunei. Mais recentemente, em Uganda, foi aprovada uma lei que torna atos homossexuais puníveis com a morte. A legislação também criminaliza a simples identificação como LGBTQIA+.
                    <hr></hr>
                    Já em outros cinco países — Afeganistão, Catar, Emirados Árabes Unidos, Paquistão e Somália — a pena de morte é possível devido à interpretação da sharia, ou lei islâmica, mas não é uma determinação legal absoluta e pode ser contestada, segundo o relatório “Homofobia de Estado”, da Associação Internacional de Pessoas Lésbicas, Gays, Bissexuais, Trans e Intersexuais (ILGA World, na sigla em inglês).
                    <hr></hr>
                    Essa situação mostra que,<b> globalmente </b>, a situação dos direitos<b> LGBTQIA+</b> é bastante desigual. Enquanto alguns países avançam na proteção e no reconhecimento dos direitos dessa comunidade, outros mantêm ou até endurecem legislações discriminatórias, punindo com a morte, trabalhos forçados ou a prisão quem pratica atos homossexuais. Por isso, a <b>luta contra a homofobia </b>continua sendo um desafio global, com avanços e retrocessos significativos em diferentes partes do mundo.
                    </p>
            </div>
            <div className={Styles.imgPrin}>
                <img src={GraficoHomo} alt="grafico informativo da folha de são paulo, sobre homofobia em 2026" />
            </div>
        </section>
    )
}
export default Homo 