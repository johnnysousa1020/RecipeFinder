import "../styles/Cta.css"
import { FaUtensils } from "react-icons/fa"

function CTA(){

    const scrollToRecipes = () => {
        const section = document.getElementById("categorias")

        if(section){
            section.scrollIntoView({
                behavior: "smooth"
            })
        }
    }


    return(
        <section className="cta">
            <div className="cta-icon">
                <FaUtensils />
            </div>

            <div className="cta-content">
                <h2>Pronto para cozinhar?</h2>

                <p>
                    Explore milhares de receitas deliciosas e
                    transforme seu dia a dia com muito sabor!
                </p>
            </div>

            <a onClick={scrollToRecipes} className="cta-button">
                Explorar Todas as Receitas ➜
            </a>
        </section>
    )
}

export default CTA