import Nav from './Nav';
import Header from './Components/Header';
import Formations from './Components/Forms';
import Avis from './Header';
import Avantages from './Header';
import Création from './Header';
import APropos from './Header';
import Contact from './Header';
import Footer from './Header';


export default function App() {
    return (
        <div>
            <Nav />
            <Header />
            <Formations />
            <Avis />
            <Avantages />
            <Création />
            <APropos />
            <Contact />
            <Footer />
    </div>
    );
}

