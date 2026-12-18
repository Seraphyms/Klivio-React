import {coeur, loupe,profil, logo, hamburgur} from '../assets';

export default function MyNav() {
    return (
    <nav className="backgroundGrisFonce">
        <div id="logoFenetre">
            <img src={logo} alt="Logo de Noctis"/>
            <a href="">Les formations</a>
        </div>
        <search>
            <form>
                <input className="backgroundGrisFonce" aria-label="Rechercher une formation" type="search" id="search-input" placeholder="Rechercher" required/>
                <img src={loupe} alt="logo loupe"/>
            </form>
        </search>
        <div id="buttons">
            <button className="backgroundWhity">Connexion</button>
            <button className="gradient">Inscription</button>
        </div>

        <div id="burburgur">
            <input id="toggle" type="checkbox"/>
            <label htmlFor="toggle" aria-label="Bouton menu nav">
                <img src={hamburgur} alt="icon de menu défilant"/>
            </label>
        </div>

        <div id="navburgur">
            <a href="#"><img src={loupe} alt="icone recherche"/>Recherche</a>
            <a href="#"><img src={coeur} alt="icone coeur"/>Formations</a>
            <a href="#"><img src={profil} alt="icone profil"/>Connexion</a>
        </div>
    </nav>
    );
}
