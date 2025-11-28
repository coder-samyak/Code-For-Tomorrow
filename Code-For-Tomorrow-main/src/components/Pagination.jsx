import React from "react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
    const pages = Array.from({ lenght: totalPages }, (_, i) => i + 1);

    return (
        <nav className="flex items-center justify-center gap-3 py-8">
            <button onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-sm 
                text-white font-medium disabled:opacity-40">
                ← Prev
            </button>
            <div className="flex items-center gap-2">
                {pages.map((p) => (
                    <button
                        key={p}
                        onClick={() => onPageChange(p)}
                        className={`w-9 h-9 rounded-full text-sm font-medium border transition ${p === currentPage ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-none shadow-md" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}`}>
                        {p}
                    </button>
                ))}
            </div>
            <button onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium disabled:opacity-40">
                Next →
            </button>
        </nav>
    );
}