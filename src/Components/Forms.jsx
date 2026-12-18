import Article from './Article';
import { potions, divination, runes, familiers, lunaire, malefices, esprit, temps} from '../assets';
import {quatreStars, cinqStars} from '../assets';


export default function Formations(){
    return(
    <section>
        <div className='form'>
            <h2>Les formations populaires</h2>
            <div className="cardContainer ">
                <Article name="Potions d'amour & d'haine" person="Eliphasy Panther | Experte en Potions" text="Premières potions, infusions dormantes, sirops d'insomnie douce et breuvage pétillant mauve." colorprix="backgroundGrisFonce texteBlanc"  backgroundcolor="backgroundWhity" img={potions} descimg="potions sur un bureau" star={quatreStars}/>
                <Article name="Divination avec crystal" person="Alastaire Riddle | Maitre en Divination" text="Apprendre à lire le tarot, les runes lunaires et reflets cristallins. Prédire le futur est maintenant possible !" colorprix="backgroundGrisFonce texteBlanc"  backgroundcolor="backgroundWhity" img={divination} descimg="mains autur d'une sphère de cristal" star={quatreStars}/>
                <Article name="Calligraphie runique" person="Anemone Highmore | RuneMasteresse" text="Trace tes premiers sigils et seaux à l'encre argentée. Esthétique, précision et un soupçon de menace" colorprix="backgroundGrisFonce texteBlanc"  backgroundcolor="backgroundWhity" img={runes} descimg="cercle de runes" star={cinqStars}/>
                <Article name="Familiers : que choisir" person="Beatrix Quinn | Professeure zoologue" text="Chauve-souris, chat noir, fatôme ? Trouve ton idéal compagnon et négoie la vie à deux" colorprix="backgroundGrisFonce texteBlanc"  backgroundcolor="backgroundWhity" img={familiers} descimg="de jolies souris en cercle" star={cinqStars}/>
            </div>
            <button className="backgroundGrisFonce texteBlanc">Voir plus de formations</button>
        </div>
        <div className="form backgroundGrisFonce texteBlanc">
            <h2>Les formations récentes</h2>
            <div className="cardContainer texteBlanc" id="Recent">
                <Article name="Magie lunaire nocturne" person="Amaryllis Frost | Pretresse Lunaire" text="Travailler par pleine lune, charger ses cristaux, respecter les cycles : le programme des nuits productives et mystérieuses" colorprix="backgroundWhity texteFonce" backgroundcolor="" img={lunaire} descimg="un ciel notcure avec la lune" star={quatreStars}/>
                <Article name="Maléfices & sortilèges" person="Hagatha Angelsin | Historienne spé. Maléfices" text="Prenez conscience du danger de la magie, comment elle fonctionne profondément et apprenez à vous en proteger, " colorprix="backgroundWhity texteFonce" backgroundcolor="" img={malefices} descimg="cercle de bougies" star={cinqStars}/>
                <Article name="Apaisement de l'esprit" person="Arwen Morelli | Mage Psychologue" text="Explorez votre esprit avec la magie mentale. Effacez, créez, retouchez des souvenirs" colorprix="backgroundWhity texteFonce" backgroundcolor="" img={esprit} descimg="man manipulant un cercle magique au dessud d'un livre" star={quatreStars}/>
                <Article name="Temps & Espace" person="Norae Black | Maitresse de la magie Temporel" text="Explorez les découvertes magiques temporels, et la théorie complexe derrière !" colorprix="backgroundWhity texteFonce" backgroundcolor="" img={temps} descimg="horloge" star={cinqStars}/>
            </div>
            <button className="backgroundWhity textFonce">Voir plus de formations</button>
        </div>
    </section>
    )
}