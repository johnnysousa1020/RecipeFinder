import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/RecipeDetails.css"

function RecipeDetails(){
    const { id } = useParams()
    const navigate = useNavigate()
    const [isFavorite, setIsFavorite] = useState(false)
    const [recipe, setRecipe] = useState(null)

    useEffect(() => {
        fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        )
        .then((response) => response.json())
        .then((data) => setRecipe(data.meals[0]))
    }, [id])

    useEffect(() => {
        const favorites =
        JSON.parse(localStorage.getItem("favorites")) || []

        const favoriteExists = favorites.some(
            (item) => item.idMeal === id
        )

        setIsFavorite(favoriteExists)

    }, [id])

    if(!recipe){
        return <h2>Carregando...</h2>
    }

    const ingredients = []

    for(let i = 1; i <= 20; i++){
        const ingredient = recipe[`strIngredient${i}`]

        if(ingredient && ingredient.trim() !== ""){
            ingredients.push(ingredient)
        }
    }

    const handleFavorite = () => {
        const favorites  =
        JSON.parse(localStorage.getItem("favorites")) || []

        if(isFavorite){
            const updatedFavorites = favorites.filter(
                (item) => item.idMeal !== recipe.idMeal
            )

            localStorage.setItem(
                "favorites",
                JSON.stringify(updatedFavorites)
            )

            setIsFavorite(false)
        }else{
            favorites.push(recipe)

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            )

            setIsFavorite(true)
        }
    }

    return(
        <div className="recipe-details">
        
        <button className="back-btn-detalhe" onClick={() => navigate(-1)}>
            ⇦ Voltar
        </button>

        <div className="recipe-header">
        
        <img className="recipe-image" src={recipe.strMealThumb} alt={recipe.strMeal} />
        
        <div className="recipe-content">
        <h1>{recipe.strMeal}</h1>

        <div className="recipe-meta">
        <p>
            <strong>Categoria:</strong> {recipe.strCategory}
        </p>

        <p>
            <strong>Origem:</strong> {recipe.strArea}</p>
        </div>

        <div className="ingredients">
            <h2>Ingredientes</h2>

            <ul>
                {ingredients.map((ingredient, index) => (
                    <li key={index}>
                        ✔️ {ingredient}
                    </li>
                ))}
            </ul>
        </div>

        <div className="recipe-actions">
            <button className="favorite-btn" onClick={handleFavorite}>
                {isFavorite ? "🤍 Remover dos Favoritos" : "❤️ Favoritar"}
            </button>

            {recipe.strYoutube && (
                <a 
                href={recipe.strYoutube}
                target="_black"          
                rel="noreferrer"
                className="youtube-btn">
                    🎥 Assistir no Youtube
                </a>
            )}
        </div>
        </div>
        </div>

        <div className="recipe-instructions">
        <h2>Modo de Preparo</h2>

        <p>{recipe.strInstructions}</p>
        </div>
        </div>
    )
}

export default RecipeDetails;