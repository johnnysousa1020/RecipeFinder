import "../styles/Hero.css"

function Hero(){

    const scrollToRecipes = () => {
        const section = document.getElementById("featured-recipes")

        if(section){
            section.scrollIntoView({
                behavior: "smooth"
            })
        }
    }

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

                <a onClick={scrollToRecipes}>Explorar Receitas</a>
            </div>
        </section>
    )
}

export default Hero;