import React, { createContext, useContext, useEffect, useState } from "react";

const PostsContext = createContext();

export const usePosts = () => useContext(PostsContext);

export function PostsProvider({ children }) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => {
                if (!res.ok) throw new
                    Error("Failed to fetch posts");
                return res.json();
            });
        const wait5s = new Promise((res) => setTimeout(res, 5000));
        Promise.all([fetchPosts, wait5s])
            .then(([fetched]) => {
                setPosts(fetched || []);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.massage || "Something went wrong");
            });
    }, []);

    const removePost = (id) => {
        setPosts((prev) => prev.filter((p) => p.id !== id));
    };


    return (
        <PostsContext.Provider
            value={{ posts, loading, error, removePost, setPosts }}>
            {children}
        </PostsContext.Provider>
    );
}