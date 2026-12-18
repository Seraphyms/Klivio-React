import Article from './Article';
function Formations(){
    return(
    <section>
        <div className='form'>
            <h2>Les formations populaires</h2>
            <div className="cardContainer backgroundWhity">
                <Article name="Potions d'amour & d'haine" person="" text="Premières potions, infusions dormantes, sirops d'insomnie douce et breuvage pétillant mauve." colorprix="backgroundFonce texteBlanc"  backgroundcolor="backgroundWhity" img="" descimg="" star=""/>
                <Article name="Divination avec crystal" person="" text="Apprendre à lire le tarot, les runes lunaires et reflets cristallins. Prédire le futur est maintenant possible !" colorprix="backgroundFonce texteBlanc"  backgroundcolor="backgroundWhity" img="" descimg="" star=""/>
                <Article name="Calligraphie runique" person="" text="Trace tes premiers sigils et seaux à l'encre argentée. Esthétique, précision et un soupçon de menace" colorprix="backgroundFonce texteBlanc"  backgroundcolor="backgroundWhity" img="" descimg="" star=""/>
                <Article name="Familiers : choisir et dresser" person="" text="Chauve-souris, chat noir, fatôme ? Trouve ton idéal compagnon et négoie la vie à deux" colorprix="backgroundFonce texteBlanc"  backgroundcolor="backgroundWhity" img="" descimg="" star=""/>
            </div>
            <button className="backgroundBleufoncé texteBlanc">Voir plus de formations</button>
        </div>
        <div className="form backgroundBleufoncé texteBlanc">
            <h2>Les formations récentes</h2>
            <div className="cardContainer texteBlanc" id="Recent">
                <Article name="Magie lunaire nocturne" person="" text="Travailler par pleine lune, charger ses cristaux, respecter les cycles : le programme des nuits productives et mystérieuses" colorprix="backgroundWhity texteFonce" backgroundcolor="" img="" descimg="" star=""/>
                <Article name="Maléfices & autres malédictions" person="" text="Prenez conscience du danger de la magie, comment elle fonctionne profondément et apprenez à vous en proteger, " colorprix="backgroundWhity texteFonce" backgroundcolor="" img="" descimg="" star=""/>
                <Article name="Apaisement de l'esprix" person="" text="Explorez votre esprit avec la magie mentale. Effacez, créez, retouchez des souvenirs" colorprix="backgroundWhity texteFonce" backgroundcolor="" img="" descimg="" star=""/>
                <Article name="Temps & Espace" person="" text="Explorez les découvertes magiques temporels, et la théorie complexe derrière !" colorprix="backgroundWhity texteFonce" backgroundcolor="" img="" descimg="" star=""/>
            </div>
            <button>Voir plus de formations</button>
        </div>
    </section>
    )
}

//MyArticle({name, person, text,colorprix = "",colortext ="", img, descimg, star})
/*.backgroundMauve{
    background-color: #c0a0d8;
}
.backgroundGrisFonce{
    background-color: #3e3b45;
}

.backgroundWhity{
    background-color: #e9d7ec;
}

.gradient{
    background: linear-gradient(45deg,#c0a0d8, #846c99);
}*/