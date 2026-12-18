import {coeur, loupe,profil, logo, hamburgur}from '../assets';


export default function APropos(){
    return(    
        <section id="propos">
            <div id="textPropo">
                <h2>À PROPOS DE NOCTIS</h2>
                <p>Chez Noctis, nous défendons des principes gravés dans notre pacte fondateur. Nous garantissons une juste récompense aux maîtres qui transmettent leur art, car chaque savoir a un prix.</p>
                <p>Libre à chacun de suivre sa propre voie : notre académie vous laisse explorer les arts occultes à votre rythme. La transparence est notre sortilège le plus ancien : aucune formule cachée, aucun enseignement dont la nature ne soit révélée à l'avance. <br/>Ensemble, ces principes forment les fondations de notre académie et guident notre mission : offrir à chaque apprenti un savoir de qualité.</p>
            </div>
            <div id="imgPropo">
                <img src={logo} alt="logo Noctis"/>
            </div>
        </section>
    
    )
}
