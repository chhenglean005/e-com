import { useEffect, useState } from "react"
import type { Product } from "../../Types"
import { dummyProducts } from "../../assets/assets"
import { Link } from "react-router-dom"
import { ArrowRightIcon } from "lucide-react"
import ProductCard from "../ProductCard"


function PopularProduct() {
    const [products,setProducts] = useState<Product[]>([])
    useEffect(()=>{
        setProducts(dummyProducts.slice(0,12));
    }, [])

  return (
<section className="py-10 bg-gray-50">

    <div className="max-w-7xl mx-auto px-6">

        <div className="
            flex flex-col md:flex-row
            items-center justify-between
            gap-6 mb-12
        ">

            <div>

                <h2 className="
                    text-4xl font-bold
                    text-gray-900
                ">
                    Our Popular Product
                </h2>

                <p className="
                    text-gray-500 mt-3 text-lg
                ">
                    Top-rated Products in this season
                </p>

            </div>

            <Link
                to='/products'
                className="
                    inline-flex items-center gap-2
                    bg-black text-white
                    px-6 py-3 rounded-full
                    font-medium
                    hover:bg-gray-800
                    transition duration-300
                "
            >

                View all

                <ArrowRightIcon className="
                    w-5 h-5
                    group-hover:translate-x-1
                    transition
                "/>

            </Link>

        </div>

        <div className="
            grid grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-8
        ">

            {products.map((product)=>(

                <ProductCard
                    key={product._id}
                    product={product}
                />

            ))}

        </div>

    </div>

</section>
  )
}

export default PopularProduct
