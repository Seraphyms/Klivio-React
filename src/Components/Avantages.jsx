import  {fleche, edit, tele, etoile, time, bulle, img} from '../assets';

export default function Aventages(){
    return(
    <section className="info">
        <div>
            <h2>LES AVANTAGES NOCTIS</h2>
            <div className="list">
                    <div className="partList">
                        <img src={fleche} alt="logo flèche"/>
                        <p>Suivez votre ascension de novice à archimage</p>
                    </div>
                    <div className="partList">
                        <img src={edit} alt="logo edit"/>
                        <p>Rituels d'entraînement et épreuves pour ancrer vos sortilèges</p>
                    </div>
                    <div className="partList">
                        <img src={tele} alt="logo téléchargement"/>
                        <p>Grimoires et parchemins à télécharger ou à imprimer</p>
                    </div>
                    <div className="partList">
                        <img src={etoile} alt="logo star"/>
                        <p>Enseignements vérifiés et scellés par nos maîtres</p>
                    </div>
                    <div className="partList">
                        <img src={time} alt="logo horloge"/>
                        <p>Apprenez à votre rythme, de l'aube au crépuscule, toute la semaine</p>
                    </div>
                    <div className="partList">
                        <img src={bulle} alt="logo tchat"/>
                        <p>Cercles d'échange dédiés pour interroger vos maîtres et vos pairs</p>
                    </div>
            </div>
        </div>
        <img className="part" src={img} alt="une femme àson bureau souris devant son ordinateur"/>
    </section>
    )
}