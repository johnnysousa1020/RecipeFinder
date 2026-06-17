import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../styles/Category.css"

function Category(){
    const { name } = useParams()
    const [recipes, setRecipes] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`
        )
        .then((response) => response.json())
        .then((data) => setRecipes(data.meals))
    }, [name])

    return(
        <div className="category-page">
        <button className="voltar-category" onClick={() => navigate(-1)}>
            ⇦ Voltar
        </button>

        <h1 className="category-title">
            Categoria: <span>{name}</span>
        </h1>

        <div className="category-grid">
        {recipes.map((recipe) => (
            <Link to={`/recipe/${recipe.idMeal}`} key={recipe.idMeal} className="recipe-link">
            <div className="recipe-cards">
                <img src={recipe.strMealThumb} alt={recipe.strMeal} width="200"/>

                <div className="recipe-infos">
                <h3>{recipe.strMeal}</h3>

                <button className="recipe-btns">
                    Ver Receita
                </button>
                </div>
            </div>
            </Link>
        ))}
        </div>
        </div>
    )
}

export default Category;