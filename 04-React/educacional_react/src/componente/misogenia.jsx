import Styles from './css/misogenia.module.css'
import Imagmain from '../assets/imagens/misogeniaHor.jpg'
import Tabelinha from '../assets/imagens/tabelinha.png'
import ImgMis from '../assets/imagens/graficoMis.png'

function Misoge() {
    return (
        <section className={Styles.misMain}>
            <div className={Styles.imagem}>
                <img src={Imagmain} alt="Mulher levantando uma placa escrita: misoginia mata" />
            </div>
            <div className={Styles.textomis}>
                <h1>Misoginia</h1>
                <p>
                    A misoginia é um tipo de discriminação descrito como ódio e aversão às mulheres em função do seu gênero. Ela é praticada tanto por meio de discursos quanto por meio de ações que vão desde assédio e intimidação até a violência física e psicológica cometida contra mulheres de todas as idades. Comentários depreciativos e que visam reduzir ou humilhar, o controle do corpo, insubordinação no ambiente de trabalho pelo fato de a chefia ser feminina e a objetificação de mulheres são apenas alguns exemplos de misoginia.
                    <hr></hr>

                    Hoje em dia, os discursos de ódio têm se propagado com maior facilidade na Internet através das redes sociais, dos fóruns de discussão e de jogos, o que reflete de maneira fora das telas. Com isso, cresce o medo e a insegurança das mulheres, sem contar os prejuízos para a sua saúde física e psicológica. A misoginia também ocasiona o aumento dos casos de violência de gênero, incluindo o feminicídio. No Brasil, a lei da misoginia é um dispositivo legal que teve seu projeto aprovado no Senado Federal e que tem como objetivo criminalizar esse preconceito.</p>
                    <hr></hr>
                    <h1>Quais são as causas da misoginia?</h1>
                    <hr></hr>
                    <p>
                    A desigualdade de gênero em que se apoia a estrutura da sociedade é uma das principais causas da misoginia. Nessa forma de organização, a figura masculina é central e está posicionada nos cargos mais altos da hierarquia política e econômica. Por muitos séculos, aliás, não era permitida a participação de mulheres nas discussões sobre a vida pública, tampouco tinham o direito de escolha através do voto.
                    <hr></hr>
                    Para além das instituições políticas e econômicas, questões históricas e culturais também contribuem, até os dias atuais, para a inferiorização da mulher no meio social e para a propagação de ideias misóginas. Pesam sobre esse fato os papéis preconcebidos de gênero, que ditam que os homens são provedores e trabalham para manterem as suas famílias, cabendo às mulheres as tarefas domésticas e o cuidado com os filhos.
                     <hr></hr>
                    Os papéis tradicionais de gênero também influenciam o imaginário acerca dos estereótipos de gênero, que reforçam expectativas sobre como as mulheres devem se comportar, o que devem sentir e qual deve ser a sua aparência. Aquelas que vão contra tais concepções acabam sofrendo com ações misóginas, como discursos de ódio e comportamentos ofensivos, incluindo comentários inapropriados, assédio e agressão física e verbal.
                      <hr></hr>
                    A maneira como os estereótipos de gênero são reforçados na mídia e na vida cotidiana, o que contempla os contextos familiar, acadêmico e profissional, acabam por submeter as mulheres à misoginia muitas vezes velada, sem que ela perceba que comportamentos, falas ou ações possam ter origem nesse tipo de preconceito. Com isso, podemos afirmar que as causas da misoginia, bem como a sua manutenção e propagação no presente, são estruturais, históricas e culturais.</p>
                    <div className={Styles.imgmiso}>
                        <img src={ImgMis} alt="grafico informativo de misoginia" />
                        <a href="https://www.cnnbrasil.com.br/nacional/brasil/brasil-bate-recorde-de-feminicidios-pelo-quarto-ano-seguido/">https://www.cnnbrasil.com.br/nacional/brasil/brasil-bate-recorde-de-feminicidios-pelo-quarto-ano-seguido/</a>
                    </div>
                    <hr></hr>
                      <h1>Exemplos de misoginia</h1>
                    <hr></hr>
                    <p>
                    Os exemplos de misoginia são numerosos e crescentes, sendo esse um tema que vem ganhando mais projeção nas redes sociais e na mídia nos últimos anos. Essa forma de preconceito acomete mulheres a todo momento e em contextos muito diversos, e muitas das vezes acaba passando desapercebido. As “brincadeiras” inapropriadas que são feitas por cônjuges colocando a mulher em uma posição inferior e associando-as exclusivamente aos serviços domésticos, como se esse fosse seu único papel na relação a dois, é uma forma de discurso misógino naturalizado. Outro exemplo é o controle do corpo e dos comportamentos.
                    <hr></hr>
                    No ambiente de trabalho, não aceitar ordens de chefes ou de superiores pelo simples fato de serem mulheres, invalidar a opinião profissional de uma colega ou apenas aceitá-la após ser corroborada por um homem são igualmente exemplos de misoginia que são sutis em um primeiro momento, mas que contribuem para a propagação e para a escalada desse tipo de preconceito.
                    <hr></hr>
                    A objetificação da mulher, vendo-a como propriedade masculina e, por isso, inferior ao homem, com atribuições limitadas, é exemplo de misoginia. Da mesma maneira, invalidar todas as suas falas, opiniões e sentimentos apontando loucura, invenção ou delírios por parte da mulher são igualmente interpretados como forma de ação misógina. Até aqui, exemplificamos esse preconceito apenas mediante falas e comportamentos que foram gradativamente normalizados, e muitos não os percebem como misoginia de fato.
                    <hr></hr>
                    Existe a forma extrema de misoginia, que é aquela que resulta na violência física, sexual e psicológica da mulher. Ações como agressão física, abuso psicológico e abuso sexual, assim como culpabilizar as mulheres que são vítimas desse tipo de violência, dizendo que elas provocaram, ou que a sua vestimenta incitou o agressor a cometer tais atos, são misoginia. O feminicídio também é uma ação misógina extrema que corresponde ao assassinato de mulheres pelo fato de serem mulheres.
                    </p>
                   <h1> Misoginia, machismo e sexismo</h1>
                   <hr></hr>
                    <p>A misoginia, o machismo e o sexismo são termos e fenômenos que apresentam correlação direta, mas que não podem ser compreendidos como sinônimos. Entenda melhor a diferença existente entre eles:
                        </p>
                    <div><img src={Tabelinha} alt="" /></div>
                

            </div>
        </section>
    )
}

export default Misoge