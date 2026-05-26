import AppPromoBanner from "../Components/Home/AppPromoBanner"
import Features from "../Components/Home/Features"
import Heero from "../Components/Home/Heero"

import HomeGategories from "../Components/Home/HomeGategories"
import News from "../Components/Home/News"
import PopularProduct from "../Components/Home/PopularProduct"


function Home() {
return (
  <div className="min-h-screen bg-gray-50">
      <Heero/>
      <Features/>
      <HomeGategories/>
      <PopularProduct/>
      <AppPromoBanner/>
      <News/>
  </div>
)
}

export default Home
