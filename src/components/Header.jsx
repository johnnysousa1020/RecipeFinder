import "../styles/Header.css"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"


function Header(){
    const [darkMode, setDarkMode] = useState(true)

    useEffect(() => {
        document.body.classList.add("dark-theme")
    }, [])

    const toggleTherme = () => {
        if(darkMode){
            document.body.classList.remove("dark-theme")
            document.body.classList.add("light-therme")
        }else{
            document.body.classList.remove("light-therme")
            document.body.classList.add("dark-theme")
        }

        setDarkMode(!darkMode)
    }

    const scrollToCategories = () => {
        const section = document.getElementById("categorias")

        if(section){
            section.scrollIntoView({
                behavior: "smooth"
            })
        }
    }

    return(
        <header className="header">
            <div className="logo">
            <span>🍔</span>
            <h1>RecipeFinder</h1>
            </div>

            <nav className="nav">
                <a>Inicio</a>
                <a onClick={scrollToCategories}>Categorias</a>
                <Link to="/favorites">❤️ Favoritos</Link>
                <button className="theme-btn" onClick={toggleTherme}>{darkMode ? "☀️" : "🌙"}</button>
            </nav>
        </header>
    )
}

export default Header