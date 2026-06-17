import "../styles/Hero.css"

function Hero(){
    return(
        <section className="hero">
            <div className="overlay">
                <h2>
                    Descubra receitas
                    <span> incríveis</span>
                </h2>

                <p>
                    Milahres de receitas deliciosas para
                    você explorar e se apaixonar
                </p>

                <a href="#featured-recipes">Explorar Receitas</a>
            </div>
        </section>
    )
}

export default Hero;