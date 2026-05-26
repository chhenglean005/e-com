import { ArrowUpRightIcon, BikeIcon, ChevronDownIcon, LogOutIcon, MapPinIcon, MenuIcon, Package2Icon, SearchIcon, ShieldIcon, ShoppingCartIcon, UserIcon, XIcon, } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


function Navbar() {
  const user: any = {name:'Chhenglean' ,email:'chhenglean@gmail.com',isAdmin:true}
  const { cartCount, setIsCartCountOpen } = {
    cartCount: 3,
    setIsCartCountOpen: (_data: any) => { }
  };
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const handlSearch = (e:React.SubmitEvent)=>{
    e.preventDefault()
      if(searchQuery.trim()){
         navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
         setSearchQuery("")
      }
  }
  const handlLogOut = ()=>{
     setUserMenuOpen(false)
     navigate('/')
  }
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-6 py-4">

    <div className="flex items-center justify-between gap-6">

      {/* Logo */}

      <Link
        to='/'
        className="flex items-center gap-2 text-1xl font-bold text-green-600"
      >
        <BikeIcon size={26}/>
        Khmer E-commerce
      </Link>

      <div className="flex items-center gap-8 flex-1 justify-end">

        {/* Nav Links */}

        <div className="hidden lg:flex items-center gap-6 text-gray-700 font-medium">

          <Link
            className="hover:text-green-600 transition"
            to='/'
          >
            Home
          </Link>

          <Link
            className="hover:text-green-600 transition"
            to='/products'
          >
            Product
          </Link>

          <Link
            className="hover:text-green-600 transition"
            to='/deals'
          >
            Deal
          </Link>

        </div>

        {/* Search */}

        <div className="flex items-center gap-5">

          <form onSubmit={handlSearch}>

            <div className="relative hidden md:block">

              <SearchIcon
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search Products..."
                value={searchQuery}
                onChange={(e)=>setSearchQuery(e.target.value)}
                className="w-[260px] lg:w-[350px] border border-gray-300 rounded-full pl-11 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-100"
              />

            </div>

          </form>

          {/* Right Action */}

          <div className="flex items-center gap-5">

            {/* Cart */}

            <button
              onClick={()=>setIsCartCountOpen(true)}
              className="relative p-2 rounded-full hover:bg-gray-100 transition"
            >

              <ShoppingCartIcon size={24}/>

              {cartCount > 0 && (

                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>

              )}

            </button>

            {/* User */}

            <div className="relative">

              {user ? (

                <button
                  onClick={()=>setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 transition px-3 py-2 rounded-full"
                >

                  <div className="w-9 h-9 rounded-full bg-green-600 text-white font-bold flex items-center justify-center">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <ChevronDownIcon size={18}/>

                </button>

              ):(

                <div className="flex items-center gap-4">

                  <Link
                    to='/login'
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    <UserIcon size={18}/>
                    Sign In
                  </Link>

                  {userMenuOpen ?

                    <XIcon
                      className="cursor-pointer"
                      onClick={()=>setUserMenuOpen(!userMenuOpen)}
                    />

                    :

                    <MenuIcon
                      className="cursor-pointer"
                      onClick={()=>setUserMenuOpen(!userMenuOpen)}
                    />

                  }

                </div>

              )}

              {userMenuOpen && (

                <>

                  {/* overlay */}

                  <div
                    className="fixed inset-0"
                    onClick={()=>setUserMenuOpen(false)}
                  />

                  {/* dropdown */}

                  <div className="absolute right-0 top-16 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">

                    {user &&(

                      <div className="border-b p-5 bg-gray-50">

                        <p className="font-bold text-lg">
                          {user?.name}
                        </p>

                        <p className="text-sm text-gray-500">
                          {user?.email}
                        </p>

                      </div>

                    )}

                    <div
                      className="flex flex-col p-3"
                      onClick={()=>setUserMenuOpen(false)}
                    >

                      {!user && (

                        <Link
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100"
                          to='/login'
                        >
                          <UserIcon size={18}/>
                          Sign in
                        </Link>

                      )}

                      {user && (

                        <Link
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100"
                          to='/orders'
                        >
                          <Package2Icon size={18}/>
                          My Orders
                        </Link>

                      )}

                      {user && (

                        <Link
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100"
                          to='/addresses'
                        >
                          <MapPinIcon size={18}/>
                          Addresses
                        </Link>

                      )}

                      <Link
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100"
                        to='/products'
                      >
                        <ArrowUpRightIcon size={18}/>
                        Products
                      </Link>

                      <Link
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100"
                        to='/deals'
                      >
                        <ArrowUpRightIcon size={18}/>
                        Deals
                      </Link>

                      {user?.isAdmin && (

                        <Link
                          className="flex items-center gap-3 px-4 py-3 rounded-lg text-green-600 hover:bg-green-50"
                          to='/admin/product'
                        >
                          <ShieldIcon size={18}/>
                          <span>Admin Panel</span>
                        </Link>

                      )}

                      {user &&(

                        <div>

                          <button onClick={handlLogOut}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50"
                          >
                            <LogOutIcon size={18}/>
                            Log out
                          </button>

                        </div>

                      )}

                    </div>

                  </div>

                </>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>
</nav>
  )
}

export default Navbar
