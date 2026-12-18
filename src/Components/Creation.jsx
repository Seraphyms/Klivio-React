import {coin, setting, crea, crayon} from '../assets';
import {coeur, loupe,profil, logo, hamburgur} from '../assets';

export default function Crea(){
    return(
    <section className="info backgroundMauve">
        <h2 id="alternateTitle">CRÉEZ VOS FORMATIONS</h2>
        <img className="part" src={crea} alt="un bureau sur lequel quelqu'un travaille"/>
        <div>
            <h2 id="initialTitle">CRÉEZ VOS FORMATIONS AVEC NOCTIS</h2>
            <div className="list">
                <div className="partList">
                    <img src={coin} alt="logo main"/>
                    <p>Un seul tribut : un pourcentage prélevé sur les ventes</p>
                </div>
                <div className="partList">
                    <img src={coeur} alt="logo coeur"/>
                    <p>Votre grimoire mis en lumière sur toute la plateforme</p>
                </div>
                <div className="partList">
                    <img src={crayon} alt="logo d'un stylo"/>
                    <p>Maîtrise totale de votre enseignement : contenu et prix</p>
                </div>
                <div className="partList">
                    <img src={setting} alt="logo paramères"/>
                    <p>Outils d'archivage : espace de commentaires, QCM, exercices, vidéos, parchemins PDF à télécharger, suivi des ventes, codes promo, gestion de la facturation, etc.</p>
                </div>
                <div className="partList">
                    <img src={profil} alt="logo profil"/>
                    <p>Le maître reste seul propriétaire de son savoir et conserve tous ses droits d'auteur</p>
                </div>
            </div>
        </div>
    </section>
    )
}