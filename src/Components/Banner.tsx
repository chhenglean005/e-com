import { TruckIcon, XIcon, ZapIcon } from "lucide-react";
import { useState } from "react"

function Banner() {
    const [bannerVisible, setBannerVisible] = useState(() => {
        return sessionStorage.getItem('banner_dismissed') !== "true";

    })
    const dismissBanner = () => {
        setBannerVisible(false);
        sessionStorage.setItem("banner_dismissed", 'true')
    }
    return (
        <div className="w-full">
            {bannerVisible && (
                <div className="flex w-full items-center justify-between gap-3 rounded-none bg-slate-900/95 px-4 py-2 text-xs text-slate-100 shadow-xl shadow-slate-900/20 sm:px-5 sm:py-3">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                        <div className="flex items-center gap-2 rounded-none bg-slate-800/90 px-3 py-1.5">
                            <TruckIcon className="h-4 w-4 text-emerald-300" />
                            <span className="font-medium">Free delivery on orders above $10</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-none bg-slate-800/90 px-3 py-1.5">
                            <ZapIcon className="h-4 w-4 text-amber-300" />
                            <span className="font-medium">Fast delivery within 24 hours</span>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={dismissBanner}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-slate-700 bg-slate-900 text-slate-200 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        aria-label="Dismiss banner"
                        title="Dismiss banner"
                    >
                        <XIcon className="h-4 w-4" />
                    </button>
                </div>
            )}
        </div>
    )
}

export default Banner
