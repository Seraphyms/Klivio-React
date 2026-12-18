function MyNav() {
    return (
    <nav className="backgroundBleufoncé">
        <div id="logoFenetre">
            <img src="logo.png" alt="Logo de Klivio"/>
            <a href="">Les formations</a>
        </div>
        <search>
            <form>
                <input className="backgroundBleufoncé" aria-label="Rechercher une formation" type="search" id="search-input" placeholder="Rechercher" required/>
                <img src="Icons/Icon-search.png" alt="logo loupe"/>
            </form>
        </search>
        <div id="buttons">
            <button >Connexion</button>
            <button className="gradient">Inscription</button>
        </div>

        <div id="burburgur">
            <input id="toggle" type="checkbox"/>
            <label htmlFor="toggle" aria-label="Bouton menu nav">
                <img src="Icons/Hamburbur.png" alt="icon de menu défilant"/>
            </label>
        </div>

        <div id="navburgur">
            <a href="#"><img src="Icons/Icon-search.png" alt="icone recherche"/>Recherche</a>
            <a href="#"><img src="Icons/heart.png" alt="icone coeur"/>Formations</a>
            <a href="#"><img src="Icons/user-profile-square.png" alt="icone profil"/>Connexion</a>
        </div>
    </nav>
    );
}
