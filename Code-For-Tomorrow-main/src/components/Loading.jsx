import React from "react";

export default function Loading() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
            <div className="animation-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white mb-6"></div>
                <div className="mb-2 text-2xl font-semibold tracking-wide">
                    Loading Posts...
                </div>
                <div className="text-sm opacity-80">
                    Fetching Content - please wait
                </div>
        </div>
    );
}