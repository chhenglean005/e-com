import { Link } from "react-router-dom"
import { categoriesData } from "../../assets/assets"

function HomeGategories() {
  return (
<section className="py-10 bg-gray-50">
    <div className="max-w-7xl mx-auto px-6">

        <div className="mb-10">
            <h2 className="text-4xl font-bold text-gray-900">
                Product Categories
            </h2>

            <p className="text-gray-500 mt-3 text-lg">
                Find exactly what you need using
            </p>
        </div>

        <div className="
            flex gap-6 overflow-x-auto scroll-smooth
            scrollbar-thin scrollbar-thumb-gray-300
            pb-4
        ">

            {categoriesData.map((cat)=>(

            <Link
                key={cat.slug}
                to={`/products?category=${cat.slug}`}
                onClick={()=> window.scrollTo(0,0)}
                className="
                    min-w-[160px]
                    bg-white rounded-2xl shadow-md
                    hover:shadow-xl hover:-translate-y-2
                    transition-all duration-300
                    p-5 flex flex-col items-center gap-4
                    border border-gray-100
                    shrink-0
                "
            >

                <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 p-3">

                    <img
                        src={cat.image}
                        alt={cat.name}
                        className="
                            w-full h-full object-contain
                            hover:scale-110 transition duration-300
                        "
                    />

                </div>

                <span className="font-semibold text-gray-800 text-center">
                    {cat.name}
                </span>

            </Link>

            ))}

        </div>

    </div>
</section>
  )
}

export default HomeGategories
