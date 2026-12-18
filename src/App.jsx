import Nav from './Components/Nav';
import Header from './Components/Header';
import Formations from './Components/Forms';
import Avis from './Components/Avis';
import Avantages from './Components/Avantages';
import Création from './Components/Creation';
import APropos from './Components/APropos';
import Contact from './Components/Contact';
import Footer from './Components/Footer';


export default function App() {
    return (
        <>
            <Nav />
            <Header />
            <main>
                <Formations />
                <Avis />
                <Avantages />
                <Création />
                <APropos />
                <Contact />
            </main>
            <div className="gradient" id="separator"></div>
            <Footer />
    </>
    );
}

//            
//            
//            
//            

