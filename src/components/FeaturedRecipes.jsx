import "../styles/FeaturedRecipes.css"
import RecipeCard from "./RecipeCard"

function FeaturedRecipes(){
    return(
        <section className="featured" id="featured-recipes">
            <h2>Receitas em Destaque</h2>

            <div className="featured-grid">
                <RecipeCard image="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9"
                title="Lasanha" category="Massas"/>

                <RecipeCard image="https://images.unsplash.com/photo-1513104890138-7c749659a591"
                title="Pizza" category="Italiana"/>

                <RecipeCard image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
                title="Hambúrguer" category="Lanches"/>

                <RecipeCard image="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
                title="Bolo" category="Sobremesas"/>
            </div>
        </section>
    )
}

export default FeaturedRecipes;