import Styles from './css/transfobia.module.css'
import Drag from '../assets/imagens/dragqueanImg.jpg'
import GraTrans from '../assets/imagens/graficoTrans.png'
function Trans(){
    return(
        <section className={Styles.transMain}>
            <div className={Styles.imgMain}>
                <img src={Drag}alt="" />
            </div>
             <div className={Styles.textoSobre}>
                            <div>
                        <h1>Transfobia</h1>
                        </div>
                        <p>
                            A transfobia é o preconceito, discriminação e hostilidade direcionados a pessoas transgênero, cujas identidades de gênero não correspondem ao sexo atribuído no nascimento, manifestando-se em diversas formas, como exclusão social, agressões e negação de direitos. Suas causas estão relacionadas a normas patriarcais e cisnormativas, desinformação sobre questões de gênero e influências religiosas.
                            <hr></hr>
                            A transfobia é considerada crime no Brasil desde 2019, sendo enquadrada na Lei de Racismo, mas a aplicação da legislação ainda enfrenta desafios. Difere da homofobia, que está relacionada à orientação sexual, focando-se na identidade de gênero. Além disso, distingue-se da bifobia, que se refere ao preconceito contra pessoas bissexuais. A transfobia é uma realidade global, com variações de gravidade conforme o país, e no Brasil, a violência contra pessoas trans, especialmente mulheres negras, é alarmante.
                            <hr></hr>
                      </p>
                      <h1>Causas da transfobia</h1>
                      <p>
As causas da transfobia são múltiplas e complexas, envolvendo fatores históricos, culturais, sociais e psicológicos. Uma das principais causas é a manutenção de um sistema patriarcal e cisnormativo, que reforça a ideia de que há apenas dois gêneros, homem e mulher, que devem corresponder rigidamente ao sexo biológico atribuído no nascimento. Esse sistema, presente em diversas culturas e instituições, gera uma grande resistência à aceitação de pessoas que não se encaixam nesse binarismo de gênero.
<hr></hr>
Além disso, a falta de educação e conhecimento sobre questões de gênero contribui para a disseminação de mitos e preconceitos sobre as pessoas trans. As representações negativas ou estereotipadas de pessoas trans nos meios de comunicação, associando-as a comportamentos desviantes ou ilegítimos, também alimentam a transfobia. Por fim, as influências religiosas e morais que pregam a manutenção de valores tradicionais de família e gênero também são fortes promotoras de atitudes transfóbicas.</p>   
<hr></hr>       
<h1>Transfobia é crime?
</h1>  
<p>Em muitos países, incluindo o Brasil, a transfobia é considerada crime. No contexto brasileiro, em 2019, o Supremo Tribunal Federal (STF) decidiu que atos de discriminação contra pessoas transgênero, assim como contra pessoas LGBTQI+ em geral, devem ser enquadrados na Lei de Racismo (Lei nº 7.716/89). Com isso, práticas transfóbicas como ofensas, humilhações, agressões físicas ou simbólicas, e exclusão social ou laboral são consideradas crimes e podem ser punidas com reclusão.
<hr></hr>
A decisão do STF representa um avanço no reconhecimento dos direitos das pessoas trans no Brasil, mas ainda há desafios na aplicação efetiva da lei, especialmente devido à resistência social e à falta de treinamento de agentes públicos para lidar com questões de gênero. A criminalização da transfobia também varia de país para país, com alguns lugares sendo mais progressistas, enquanto outros ainda mantêm leis e políticas que, direta ou indiretamente, incentivam a discriminação.</p>
        <img src={GraTrans} alt="" />
        <a href="https://www.cnnbrasil.com.br/nacional/brasil/pelo-menos-80-pessoas-trans-foram-mortas-no-brasil-em-2025-mostra-dossie/">https://www.cnnbrasil.com.br/nacional/brasil/pelo-menos-80-pessoas-trans-foram-mortas-no-brasil-em-2025-mostra-dossie/</a>
        </div>


        </section>
    )
}
export default Trans