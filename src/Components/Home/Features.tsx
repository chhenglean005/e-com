import { heroSectionData } from "../../assets/assets"

function Features() {
  return (
<section className="py-1 px-3">

    <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {heroSectionData.hero_features.map((feature,i)=>(

                <div
                    key={i}
                    className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:-translate-y-2 transition duration-300"
                >

                    <div className="flex items-start gap-5">

                        <div className="bg-green-100 text-green-600 p-4 rounded-2xl">

                            <feature.icon className="w-7 h-7"/>

                        </div>

                        <div>

                            <p className="text-lg font-bold text-gray-900 mb-2">
                                {feature.title}
                            </p>

                            <p className="text-gray-500 leading-relaxed">
                                {feature.desc}
                            </p>

                        </div>

                    </div>

                </div>

            ))}

        </div>

    </div>

</section>
  )
}

export default Features
