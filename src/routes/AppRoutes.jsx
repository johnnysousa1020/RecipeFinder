import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Category from "../pages/Category";
import RecipeDetails from "../pages/RecipeDetails";
import Favorites from "../pages/Favorites";
import SearchResults from "../components/SearchResults";

function AppRoutes(){
    return(
        <HashRouter>
          <Routes>
            <Route path="/" element={<Home />}/>

            <Route path="/category/:name" element={<Category />}/>

            <Route path="/recipe/:id" element={<RecipeDetails />}/>

            <Route path="/favorites" element={<Favorites />}/>

            <Route path="/search/:term" element={<SearchResults />}/>
          </Routes>
        </HashRouter>
    )
}

export default AppRoutes