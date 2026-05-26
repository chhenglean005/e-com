import { BikeIcon} from "lucide-react"
import { Link } from "react-router-dom"
import { footerData } from "../assets/assets"

function Footer() {
  return (
<footer className="bg-slate-950 text-slate-300">

    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">

        {/* Top */}
        <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-5
            gap-10
            border-b border-slate-800
            pb-12
        ">

            {/* Brand */}
            <div className="lg:col-span-2">

                <Link
                    to='/'
                    className="
                        flex items-center gap-3
                        text-2xl font-bold
                        text-white
                        mb-5
                    "
                >
                    <BikeIcon className="text-green-500" />
                    <span>Khmer E-Commerce</span>
                </Link>

                <p className="leading-relaxed text-slate-400 mb-6">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Natus quidem ea minus provident quaerat animi cupiditate.
                </p>

                {/* Social Icons */}
                <div className="flex gap-4">

                    {footerData.brand.socials.map((social,i)=>(
                        <a
                            key={i}
                            href={social.link}
                            className="
                                w-10 h-10
                                rounded-full
                                bg-slate-800
                                flex items-center justify-center
                                hover:bg-green-600
                                hover:text-white
                                transition
                            "
                        >
                            <social.icon className="w-5 h-5"/>
                        </a>
                    ))}

                </div>

            </div>

            {/* Sections */}
            {footerData.sections.map((Section,i)=>(

                <div key={i}>

                    <h3 className="
                        text-lg
                        font-semibold
                        text-white
                        mb-5
                    ">
                        {Section.title}
                    </h3>

                    <ul className="space-y-3">

                        {Section.links.map((link,i)=>(

                            <li key={i}>

                                {link.to ? (

                                    <Link
                                        to={link.to}
                                        className="
                                            hover:text-green-400
                                            transition
                                        "
                                    >
                                        {link.label}
                                    </Link>

                                ) : (

                                    <a
                                        href={link.href}
                                        className="
                                            hover:text-green-400
                                            transition
                                        "
                                    >
                                        {link.label}
                                    </a>

                                )}

                            </li>

                        ))}

                    </ul>

                </div>

            ))}

            {/* Contact Us */}
            <div>

                <h3 className="
                    text-lg
                    font-semibold
                    text-white
                    mb-5
                ">
                    Contact Us
                </h3>

                <ul className="space-y-4">

                    {footerData.contact.map((item,i)=>{

                        const Icon = item.icon;

                        return(

                            <li
                                key={i}
                                className="flex items-start gap-3"
                            >
                                <Icon className="
                                    w-5 h-5
                                    text-green-500
                                    mt-1
                                "/>

                                <span>{item.text}</span>

                            </li>

                        )

                    })}

                </ul>

            </div>

        </div>

        {/* Bottom */}
        <div className="
            flex flex-col md:flex-row
            items-center
            justify-between
            gap-4
            pt-8
        ">

            <p className="text-sm text-slate-500">
                {footerData.bottom.copyright}
            </p>

            <div className="flex gap-6">

                {footerData.bottom.links.map((link,i)=>(

                    <a
                        key={i}
                        href={link.href}
                        className="
                            text-sm
                            hover:text-green-400
                            transition
                        "
                    >
                        {link.label}
                    </a>

                ))}

            </div>

        </div>

    </div>

</footer>
  )
}

export default Footer
