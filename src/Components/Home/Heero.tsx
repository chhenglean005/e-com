import { ArrowRightIcon } from "lucide-react"
import { heroSectionData } from "../../assets/assets"
import { Link } from "react-router-dom"


function Heero() {
  return (
<section className="max-w-7xl mx-auto px-6 lg:px-12 py-8">

    {/* Changed lg:grid-cols-3 to lg:grid-cols-2 so columns split 50/50 */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">

        {/* LEFT SIDE */}
        {/* Removed lg:col-span-1 since it defaults to 1 column anyway */}
        <div className="relative rounded-3xl overflow-hidden group">

            <img
                src={heroSectionData.hero_image}
                alt="hero"
                className="w-full h-[415px] object-cover group-hover:scale-105 duration-500"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-black/35"></div>

            {/* content */}
            <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-center">

                {/* badge */}
                <div className="inline-flex w-fit items-center mb-4 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-xs font-medium text-orange-300">
                    🌿 Farm-Fresh & Organic
                </div>

                <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                    Nourish your home
                    <span className="block mt-2 text-green-400">
                        with Earth's finest
                    </span>
                </h1>

            </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-5">

            {/* TOP CARD */}
            <div className="bg-orange-200 rounded-3xl shadow-md overflow-hidden">

                <div className="flex justify-between items-center p-4">

                    <h2 className="text-lg font-bold">
                        Best Products
                    </h2>

                    <Link
                        to='/products'
                        className="flex items-center gap-1 text-sm text-orange-500 hover:text-orange-600"
                    >
                        View all
                        <ArrowRightIcon className="w-4 h-4"/>
                    </Link>

                </div>

                <img
                    src={heroSectionData.hero2_image}
                    alt="hero2"
                    className="w-full h-[145px] object-cover hover:scale-105 duration-500"
                />

            </div>

            {/* BOTTOM CARD */}
            <div className="bg-emerald-500 text-white rounded-3xl shadow-md overflow-hidden">

                <div className="flex justify-between items-center p-4">

                    <h2 className="text-lg font-bold">
                        More Discount
                    </h2>

                    <Link
                        to='/deal'
                        className="flex items-center gap-1 text-sm text-orange-100 hover:text-white"
                    >
                        View all
                        <ArrowRightIcon className="w-4 h-4"/>
                    </Link>

                </div>

                <img
                    src={heroSectionData.hero3_image}
                    alt="hero3"
                    className="w-full h-[145px] object-cover hover:scale-105 duration-500"
                />

            </div>

        </div>

    </div>

</section>
  )
}

export default Heero
