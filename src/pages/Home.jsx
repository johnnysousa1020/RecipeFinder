import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import Hero from '../components/Hero'
import FeaturedRecipes from '../components/FeaturedRecipes'
import Categories from '../components/Categories'
import CTA from '../components/Cta'
import Footer from '../components/Footer'

function Home(){
    return (
    <>
      <Header />
      <Hero />
      <SearchBar />
      <FeaturedRecipes />
      <Categories />
      <CTA />
      <Footer />
    </>
  )
}

export default Home;