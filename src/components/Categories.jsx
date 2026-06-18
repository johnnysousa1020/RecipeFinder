import "../styles/Categories.css"
import { Link } from "react-router-dom";

function Categories(){
    const categories = [
        { id: 1, icon: "🍝", name: "Massas", apiName: "Pasta" },
        { id: 2, icon: "🍗", name: "Frango", apiName: "Chicken" },
        { id: 3, icon: "🍰", name: "Sobremesas", apiName: "Dessert" },
        { id: 4, icon: "🦐", name: "Frutos do Mar", apiName: "Seafood" },
        { id: 5, icon: "🥩", name: "Carnes", apiName: "Beef" },
        { id: 6, icon: "🥗", name: "Vegetariano", apiName: "Vegetarian" },
    ]

    return(
        <section className="categories" id="categorias"> 
            <h2>Categorias Populares</h2>

            <div className="categories-grid">
                {categories.map((category) => (
                    <Link to={`/category/${category.apiName}`} className="category-link" key={category.id}>
                    <div className="category-card" key={category.id}>
                        <span>{category.icon}</span>
                        <h3>{category.name}</h3>
                    </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default Categories;