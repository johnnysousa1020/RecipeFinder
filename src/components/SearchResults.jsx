import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "../styles/SearchResults.css" 

function SearchResults(){
    const { term } = useParams()
    const [recipes, setRecipes] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`
        )
        .then((response) => response.json())
        .then((data) => {
            setRecipes(data.meals || [])
        })
    }, [term])

    if(recipes.length === 0){
        return(
            <div className="search-results">
                <button className="voltar-results" onClick={() => navigate(-1)}>
                ⇦ Voltar
                </button>
                
                <h1>Nenhuma receita encontrada</h1>

                <p className="search-no-results">
                    Tente pesquisar por:
                </p>

                <div className="suggestions">
                    <span>Chicken</span>
                    <span>Beef</span>
                    <span>Cake</span>
                    <span>Pasta</span>
                    <span>Fish</span>
                </div>
            </div>
        )
    }

    return(
        <div className="search-results">
            <button className="voltar-results" onClick={() => navigate(-1)}>
                ⇦ Voltar
            </button>

            <h1>Resultados para: {term}</h1>

            <div className="recipes-grid-itens">
                {recipes.map((recipe) => (
                    <Link key={recipe.idMeal} to={`/recipe/${recipe.idMeal}`} className="recipe-card-itens">
                     <img src={recipe.strMealThumb} alt={recipe.strMeal} />

                     <div className="recipe-card-content">
                     <h3>{recipe.strMeal}</h3>

                     <p>{recipe.strCategory}</p>
                     </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default SearchResults;