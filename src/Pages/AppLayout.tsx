import { Outlet } from "react-router-dom"
import Banner from "../Components/Banner"
import Navbar from "../Components/Navbar"
import Footer from "../Components/Footer"
import CartSideBar from "../Components/CartSideBar"


function AppLayout() {
  return (
    <>
      <Banner />
      <Navbar />
      <main className="min-h-screen">
        <Outlet/>
      </main >
      <Footer/>
      <CartSideBar/>
    </>
  )
}

export default AppLayout
