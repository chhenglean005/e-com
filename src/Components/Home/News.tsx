import { MailIcon } from "lucide-react"

function News() {
  return (
<section className="px-3 lg:px-12 py-2">

    <div className="
        max-w-4xl mx-auto
        bg-slate-900
        rounded-3xl
        px-8 md:px-14 py-12
        text-center
        shadow-2xl
    ">

        {/* Icon */}
        <div className="
            w-16 h-16
            mx-auto mb-6
            rounded-full
            bg-green-600/20
            flex items-center justify-center
        ">
            <MailIcon className="w-8 h-8 text-green-400" />
        </div>

        {/* Title */}
        <h2 className="
            text-3xl md:text-4xl
            font-bold
            text-white
            mb-4
        ">
            Subscribe to our Newsletter
        </h2>

        {/* Description */}
        <p className="
            text-slate-300
            max-w-2xl
            mx-auto
            leading-relaxed
            mb-8
        ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Aperiam doloremque, soluta explicabo eum modi rem laborum.
        </p>

        {/* Form */}
        <form
            onSubmit={(e)=>e.preventDefault()}
            className="
                flex flex-col sm:flex-row
                gap-4
                max-w-2xl
                mx-auto
            "
        >

            <input
                type="email"
                placeholder="Enter your email address..."
                required
                className="
                    flex-1
                    px-5 py-4
                    rounded-xl
                    bg-slate-800
                    border border-slate-700
                    text-white
                    outline-none
                    focus:ring-2
                    focus:ring-green-500
                "
            />

            <button
                type="submit"
                className="
                    px-8 py-4
                    rounded-xl
                    bg-green-600
                    hover:bg-green-700
                    text-white
                    font-semibold
                    transition-all duration-300
                    hover:scale-105
                    active:scale-95
                "
            >
                Subscribe
            </button>

        </form>

    </div>

</section>
  )
}

export default News
