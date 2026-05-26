import { appPromoBannerData, assets } from "../../assets/assets"

function AppPromoBanner() {
  return (
<section className="px-6 lg:px-12 py-12">

    <div className="
        max-w-7xl mx-auto
        bg-gradient-to-r from-green-600 to-emerald-500
        rounded-3xl
        overflow-hidden
        shadow-xl
        px-8 md:px-12 py-10
        flex flex-col lg:flex-row
        items-center
        justify-between
        gap-10
    ">

        {/* Left Side */}
        <div className="flex-1 text-white">

            <h2 className="
                text-3xl md:text-5xl
                font-bold
                leading-tight
                mb-4
            ">
                {appPromoBannerData.title}
            </h2>

            <p className="
                text-white/90
                text-lg
                max-w-xl
                mb-8
            ">
                {appPromoBannerData.description}
            </p>

            <div className="flex flex-wrap gap-4">

                <button className="
                    bg-white
                    text-green-700
                    px-6 py-3
                    rounded-xl
                    font-semibold
                    hover:bg-gray-100
                    transition
                ">
                    App Store
                </button>

                <button className="
                    border border-white
                    text-white
                    px-6 py-3
                    rounded-xl
                    font-semibold
                    hover:bg-white hover:text-green-700
                    transition
                ">
                    Google Play
                </button>

            </div>

        </div>

        {/* Right Side */}
        <div className="flex-1 flex justify-center">

            <img
                src={assets.delivery_truck}
                alt="delivery truck"
                className="
                    w-full
                    max-w-md
                    object-contain
                    drop-shadow-2xl
                    hover:scale-105
                    transition duration-300
                "
            />

        </div>

    </div>
</section>
  )
}

export default AppPromoBanner
