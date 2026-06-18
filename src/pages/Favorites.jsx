import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import "../styles/Favorites.css"

function Favorites(){
    const [favorites, setFavorites] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        const savedFavorite = 
        JSON.parse(localStorage.getItem("favorites")) || []

        setFavorites(savedFavorite)
    }, [])

    const removeFavorite = (id) => {
        const updatedFavorites = favorites.filter(
            (recipe) => recipe.idMeal !== id
        )

        setFavorites(updatedFavorites)

        localStorage.setItem(
            "favorites",
            JSON.stringify(updatedFavorites)
        )
    }

    if(favorites.length === 0){
        return(
            <div className="favorites-page">
                <button className="voltar-favorite" onClick={() => navigate(-1)}>
                    ⇦ Voltar
                 </button>
                <h1>Meus Favoritos ❤️</h1>

                <p className="empaty-message">
                    Nenhuma receita favorita ainda.
                </p>
            </div>
        )
    }

    return(
        <div className="favorites-page">
        <button className="voltar-favorite" onClick={() => navigate(-1)}>
            ⇦ Voltar
        </button>

        <h1>Meus Favoritos</h1>

        <div className="favorites-grid">
            {favorites.map((recipe) => (
            <div key={recipe.idMeal} className="favorite-card">
                <Link to={`/recipe/${recipe.idMeal}`} className="favorite-link">
                <img src={recipe.strMealThumb} alt={recipe.strMeal} />

                <h3>{recipe.strMeal}</h3>
                </Link>

                <button className="remove-btn" onClick={() => removeFavorite(recipe.idMeal)}>
                    🗑️ Remover
                </button>
            </div>
        ))}
        </div>
        </div>
    )
}

export default Favorites