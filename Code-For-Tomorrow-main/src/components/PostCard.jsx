import React from "react";

export default function PostCard({ post, onRemove }) {
    return (
        <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-1 hover:shadow-2xl flex flex-col">
            <div className="h-32 bg-gradient-to-r from-indigo-400 to-pink-400 flex items-center justify-centre text-white text-4xl font-bold">
                #{post.id}
            </div>
            <button onClick={() => onRemove(post.id)}
                aria-label="Remove post"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 hover:bg-red-200 hover:scale-110 transition"
                title="Remove">
                X
            </button>
            <div className="p-4 flex flex-col flex-1">
                <h3 className="font-semibold text-gray-800 text-lg mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-sm text-gray-600 flex-1 line-clamp-3">{post.body}</p>
            </div>
            <div className="px-4 py-3 bg-gray-50 border-t text-xs text-gray-500">
                Posted on {new Date().toLocaleDateString()}
            </div>
        </div>
    )
}