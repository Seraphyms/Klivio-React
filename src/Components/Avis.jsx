import {quatreStars, cinqStars} from '../assets';
import { salem, vampy} from '../assets';

export default function Avis(){
    return(
    <section id="avis">
        <h2>AVIS CLIENTES</h2>
        <div className="cardContain">
            <div className="card">
                <img src={salem} className="pdp" alt="Photo d'une sorcière"/>
                <h3>Salem</h3>
                <img src={cinqStars} className="note" alt="5 star note"/>
                <p>J'ai trouvé le parcours très bien structuré: cours simples, sorts pertinents et gravage de runes qui m'ont permis d'ameliorer immédiatement mes capacités. Le site est clair et la progression est motivante — parfait pour se former en autonomie à la magie ✿</p>
            </div>
            <div className="card">
                <img src={vampy} className="pdp" alt="Photo d'une femme aux cheveux courts brun et au chapeau"/>
                <h3>Vampy</h3>
                <img src={cinqStars} className="note" alt="5 star note"/>
                <p>Bon équilibre entre théorie et pratique. Les chapitres sont complets, et le support et les professerus sont vraiment à l'écoute,ca m'a vraiment aidé. Idéal pour démarrer et progresser rapidement.</p>
            </div>
        </div>
    </section>
    )
}
