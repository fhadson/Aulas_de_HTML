import Styles from './css/racismo.module.css'
import Diganao from '../assets/imagens/DigaNao.jpg'
import Grafico from '../assets/imagens/graficoracis.png'

function Racis() {
    return (
        <section className={Styles.RacisMain}>
            <div className={Styles.imgMain}>
                <img src={Diganao}alt="" />
            </div>
            <div className={Styles.textoSobre}>
                <div>
            <h1>Racismo</h1>
            <p>
                O racismo é a discriminação ou preconceito contra pessoas por causa de sua raça,
                etnia, cor ou origem. Ele pode se manifestar em atitudes, estereótipos, exclusão
                social e violência.<hr></hr>
           A crença em que uma raça, etnia ou certas características físicas sejam superiores a outras.
O racismo pode se manifestar tanto em nível individual, como em nível institucional, através de políticas como a escravidão, o apartheid, o holocausto, o colonialismo, o imperialismo, dentre outros.

Embora o racismo associe-se ao preconceito contra os negros, ele pode se manifestar contra qualquer raça ou etnia, sejam asiáticos, indígenas, etc.</p>
</div>
<div>
<h1>Tipos de racismo</h1>
<p><b>
→ Preconceito e discriminação racial ou crime de ódio racial</b>
<hr></hr>
Nessa forma direta de racismo, um indivíduo ou grupo manifesta-se de forma violenta física ou verbalmente contra outros indivíduos ou grupos por conta da etnia, raça ou cor, bem como nega acesso a serviços básicos (ou não) e a locais pelos mesmos motivos. Nesse caso, a lei 7716, de 1989, do Código Penal brasileiro prevê punições a quem praticar tal crime.
<hr></hr>
<b>
→ Racismo institucional</b>
<hr></hr>
De maneira menos direta, o racismo institucional é a manifestação de preconceito por parte de instituições públicas ou privadas, do Estado e das leis que, de forma indireta, promovem a exclusão ou o preconceito racial. Podemos tomar como exemplo as formas de abordagem de policiais contra negros, que tendem a ser mais agressivas. Isso pode ser observado nos casos de Charlottesville, na Virgínia (EUA), quando após sucessivos assassinatos de negros desarmados e inocentes por parte de policiais brancos, que alegavam o estrito cumprimento do dever, a população local revoltou-se e promoveu uma série de protestos.
<hr></hr>
<b>
→ Racismo estrutural</b>
<hr></hr>
De maneira ainda mais branda e por muito tempo imperceptível, essa forma de racismo tende a ser ainda mais perigosa por ser de difícil percepção. Trata-se de um conjunto de práticas, hábitos, situações e falas embutido em nossos costumes e que promove, direta ou indiretamente, a segregação ou o preconceito racial. Podemos tomar como exemplos duas situações:
<hr></hr>
1. O acesso de negros e indígenas a locais que foram, por muito tempo, espaços exclusivos da elite, como universidades. O número de negros que tinham acesso aos cursos superiores de Medicina no Brasil antes das leis de cotas era ínfimo, ao passo que a população negra estava relacionada, em sua maioria, à falta de acesso à escolaridade, à pobreza e à exclusão social.
<hr></hr>
2. Falas e hábitos pejorativos incorporados ao nosso cotidiano tendem a reforçar essa forma de racismo, visto que promovem a exclusão e o preconceito mesmo que indiretamente. Essa forma de racismo manifesta-se quando usamos expressões racistas, mesmo que por desconhecimento de sua origem, como a palavra “denegrir”.
<hr></hr>
Também acontece quando fazemos piadas que associam negros e indígenas a situações vexatórias, degradantes ou criminosas ou quando desconfiamos da índole de alguém por sua cor de pele. Outra forma de racismo estrutural muito praticado, mesmo sem intenção ofensiva, é a adoção de eufemismos para se referir a negros ou pretos, como as palavras “moreno” e “pessoa de cor”. Essa atitude evidencia um desconforto das pessoas, em geral, ao utilizar as palavras “negro” ou “preto” pelo estigma social que a população negra recebeu ao longo dos anos. Porém, ser negro ou preto não é motivo de vergonha, pelo contrário, deve ser encarado como motivo de orgulho, o que derruba a necessidade de se “suavizar” as denominações étnicas com eufemismos.
<hr></hr>
<b>
Leia também: <a href="https://brasilescola.uol.com.br/historiag/os-panteras-negras-luta-racial-nos-eua.htm"> Os Panteras Negras e a luta racial nos EUA</a></b>
<b>
    <div className={Styles.imgracis}>
        <img src={Grafico} alt="" />
        <a href="https://almapreta.com.br/sessao/cotidiano/brasil-aumento-casos-racismo-anuario-seguranca-publica/">https://almapreta.com.br/sessao/cotidiano/brasil-aumento-casos-racismo-anuario-seguranca-publica/</a>
    </div>
<h2>Lei para crime de racismo</h2></b>
</p>
<p>
Em janeiro de 1989, foi sancionada a lei nº 7716, que tipifica como crime qualquer manifestação, direta ou indireta, de segregação, exclusão e preconceito com motivação racial. Essa lei representa um importante passo na luta contra o preconceito racial e prevê penas de um a três anos de reclusão aos que cometerem crimes de ódio ou intolerância racial, como negar emprego a pessoas por sua raça ou acesso a instituições de ensino e a estabelecimentos públicos ou privados abertos ao público.
<hr></hr>
Quando o crime de incitação ocorrer em veículos de comunicação, a pena pode chegar a cinco anos. Essa lei também torna crime a fabricação, divulgação e comercialização da suástica nazista para fins de preconceito racial.

Desde 2015, tramita no Congresso Nacional um projeto de lei do então Senador da República Paulo Paim (PT – RS) que modifica o Código Penal brasileiro, tornando o racismo um agravante para outros crimes. Se implantado, o projeto de lei resultará em penas mais severas para os crimes de lesão corporal e homicídio, quando estes resultarem de ódio e preconceito racial.</p>
<p>fontes:<hr></hr>
    <a href="https://brasilescola.uol.com.br/sociologia/racismo.htm">https://brasilescola.uol.com.br/sociologia/racismo.htm</a></p>

</div>
</div>
        </section>
    )
}

export default Racis