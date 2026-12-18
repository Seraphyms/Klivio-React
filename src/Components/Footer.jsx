import {place, tel, mail, insta, linkdin, X, facebook} from '../assets';
import {coeur, loupe,profil, logo, hamburgur}from '../assets';


export default function Footer(){
    return(
            <footer>
        <div id="partOfFoot1">
            <div className="img">
                <img src={logo} id="logofooter" alt="logo klivio"/>
            </div>
            <div className="footerInfos">
                <div>
                    <h3>Mentions légales</h3>
                    <ul>
                        <li><a href="">CGU</a></li>
                        <li><a href="">CGV</a></li>
                        <li><a href="">FAQ</a></li>
                        <li><a href="">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h3>Coordonnées</h3>
                    <ul>
                    <li id="adresse"><img src={place} alt="logo stylo"/><p>1 chemin fabulesque,<br/> Brocéliandre </p></li>
                    <li><img src={tel} alt="logo téléphone"/><p>01.02.03.04.05</p></li>
                    <li><img src={mail} alt="logo Mail"/><p>contact@noctis.fr</p></li>
                    </ul>
                </div>
            </div>
            <div id="buttonFooter">
                <button>Connexion</button>
                <button className="gradient"> Inscription</button>
            </div>
        </div>
        <span></span>        
        <div id="partOfFoot2">
            <p>© Noctis - 1887 </p>
            <div id="reseaux">
                <p>Suivez-nous</p>
                <a href=""><img src={facebook} alt="Facebook"/></a>
                <a href=""><img src={X} alt="X"/></a>
                <a href=""><img src={insta} alt="Instagram"/></a>
                <a href=""><img src={linkdin} alt="Linkedin"/></a>
            </div>
        </div>
    </footer>
    )
}