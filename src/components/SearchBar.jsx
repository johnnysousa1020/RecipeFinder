import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SearchBar.css"

function SearchBar(){
    const [search, setSearch] = useState("")
    const navigate = useNavigate()

    const traslations = {
        frango: "chicken",
        carne: "beef",
        bolo: "cake",
        peixe: "fish",
        massa: "pasta",
        macarrão: "pasta",
        macarrao: "pasta",
        arroz: "rice",
        porco: "pork",
        cordeiro: "lamb",
    };

    const handleSearch = () => {
        if(!search.trim()) return;

        const translatedTerm = 
        traslations[search.toLowerCase()] || search;

        navigate(`/search/${translatedTerm}`)
    }

    return(
        <section className="search-section">
            <h2>Encontre sua próxima receita</h2>

            <p>
                Explore milhares de receitas deliciosas
            </p>

            <div className="search-box">
                <input type="text" placeholder="Pesquisar receitas..." value={search} onChange={(e) => setSearch(e.target.value)}/>

                <button onClick={handleSearch}>🔍</button>
            </div>
        </section>
    )
}

export default SearchBar;