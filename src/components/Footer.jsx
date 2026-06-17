import "../styles/Footer.css"
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa"

function Footer(){
    return(
    <footer className="footer">
        <div className="footer-container">

            <div className="footer-brand">
                <h2>🍔 RecipeFinder</h2>

                <p>
                    Encontre as melhores receitas para
                    cada momento do seu dia
                </p>
            </div>

            <div className="footer-links">
                <h3>Navegação</h3>

                <a href="#">Inicio</a>
                <a href="#">Categorias</a>
                <a href="#">Favoritos</a>
            </div>

            <div className="footer-links">
                <h3>Ajuda</h3>

                <a href="#">Sobre nós</a>
                <a href="#">Contato</a>
                <a href="#">Perguntas frequentes</a>
            </div>

            <div className="footer-social">
                <h3>Siga-nos</h3>

                <div className="social-icons">
                    <a href="#">
                        <FaInstagram />
                    </a>

                    <a href="#">
                        <FaFacebookF />
                    </a>

                    <a href="#">
                        <FaTwitter />
                    </a>

                    <a href="#">
                        <FaYoutube />
                    </a>
                </div>
            </div>

        </div>

        <div className="footer-bottom">
            <p>
                2026 RecipeFinder. Todos os direitos reservados.
            </p>
        </div>
    </footer>
    )
}

export default Footer