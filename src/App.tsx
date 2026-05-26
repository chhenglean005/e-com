import {Toaster} from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import AppLayout from './Pages/AppLayout'
import Products from './Pages/Products'
import ProductPage from './Pages/ProductPage'
import SearchResult from './Pages/SearchResult'
import FlashDeals from './Pages/FlashDeals'
import Checkout from './Pages/Checkout'
import MyOrder from './Pages/MyOrder'
import OrderTracking from './Pages/OrderTracking'
import Addresses from './Pages/Addresses'
import ProtectedRoute from './Components/ProtectedRoute'
import Home from './Pages/Home'
function App() {
  return (
    <>
       <Toaster position='top-right' toastOptions={{duration:3000,style:{
         background: "#1B3022",color:"#fff",borderRadius:"12px",fontSize:"14px"
       }}}/>
       <Routes>
       {/* Auth Page - No navbar or footer  */}
       <Route path='/login' element={<Login/>} />

          {/* Main page with navbar & footer */}
      <Route path='/' element = {<AppLayout/>}>
        <Route index element={<Home/>}/>
        <Route path='products' element={<Products/>}/>
        <Route path='products/:id' element={<ProductPage/>}/>
        <Route path='search' element={<SearchResult/>}/>
        <Route path='deals' element={<FlashDeals/>}/>
        <Route element={<ProtectedRoute/>}>
           <Route path='checkout' element = {<Checkout/>}/>
           <Route path='orders' element = {<MyOrder/>}/>
           <Route path='orders/:id' element = {<OrderTracking/>}/>
           <Route path='addresses' element = {<Addresses/>}/>
        </Route>
      </Route>

       </Routes>

    </>
  )
}

export default App
