import "../styles/RecipeCard.css"

function RecipeCard({ image, title, category }){
    return(
        <div className="recipe-card">
            <img src={image} alt={title} />

            <div className="recipe-info">
                <h3>{title}</h3>
                <p>{category}</p>
            </div>
        </div>
    )
}

export default RecipeCard;