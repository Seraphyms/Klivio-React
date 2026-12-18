export default function Contact(){
    return(
    <section id="contact">
        <h2>NOUS CONTACTER</h2>
        <span></span>        
        <form action="/contact" method="POST">
            <div id="nameMail">
                <input type="text" aria-label="Entrez votre nom" id="name" className="backgroundGrisFonce" name="nom" placeholder="Nom"/>
                <input type="email" id="email" aria-label="Entrez votre email" className="backgroundGrisFonce" name="email" placeholder="Email"/>
            </div>
            <textarea name="Message" aria-label="Saisissez votre message à envoyer" className="backgroundGrisFonce" id="message" placeholder="Votre message" rows="6"></textarea>
            <button className="backgroundMauve" type="submit">Envoyer</button>
        </form>
    </section>
    )
}