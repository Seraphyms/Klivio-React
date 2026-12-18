function MyArticle({name, person, text,colorprix = "",backgroundcolor="", img, descimg, star}){
    let descnote = "note de 5/5";
    if(star == "Icons/4S-Note.png"){
        descnote = "note de 4/5";
    };

    return(
        <article className={backgroundcolor} >
                <div className="imgContainer ">
                    <img src={img} alt={descimg}/>
                    <div className={`prix ${colorprix}`}>
                        <p>15,99€</p>
                        <p className="barré">60€</p>
                    </div>
                </div>
                <div className="textContainer">
                    <h3>{name}</h3>
                    <p>{person}</p>
                    <img src={star} alt={descnote}/>
                    <p>{text}</p>
                </div>
            </article>
    )
}