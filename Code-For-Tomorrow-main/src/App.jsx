import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { usePosts } from './context/PostsContext';
import Loading from './components/Loading';
import PostCard from './components/PostCard';
import Pagination from './components/Pagination';


const PAGE_SIZE = 6;

function App() {
  const { posts, loading, error, removePost, SetPosts } = usePosts();
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [posts.length, currentPage]);

  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const currentPosts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return posts.slice(start, start + PAGE_SIZE);
  }, [posts, currentPage]);

  const handleRemove = (id) => {
    removePost(id);
  };

  if (loading) return <Loading />;
  if (error) return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='bg-white rounded-lg p-6 shadow'>
        <p className='text-red-600 font-semibold'>Error:</p>
        <p className='text-sm text-gray-700'>{error}</p>
        <button onClick={() => window.location.reload()}
          className='mt-4 px-4 py-4 bg-gray-800 text-white rounded'>Retry</button>
      </div>
    </div>
  );

  return (
    <div className='min-h-screen py-8 px-4 md:px-8 lg:px-16'>
      <header className='max-w-6xl mx-auto mb-10 text-center'>
        <h1 className='text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 bg-clip-text text-transparent'>
          Awesome Posts Gallery
        </h1>
        <p className='text-sm md:text-base text-gray-600 mt-2'>
          Click <span className='text-red-500 font-semibold'>X</span> to remove a card - new card auto-fill the space.
        </p>
      </header>
      <main className='max-w-6xl mx-auto'>
        <section className='grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
          {currentPosts.map((p) => (
            <PostCard key={p.id} post={p} onRemove={handleRemove} />
          ))}
          {currentPosts.length < PAGE_SIZE && Array.from({ length: PAGE_SIZE - currentPosts.length }).map((_, i) => (
            <div key={`ph-${i}`}
              className='bg-transparent rounded-lg p-4 min-h-[180px]' />
          ))
          }
        </section>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(p) => setCurrentPage(p)} />
      </main>
      <footer className='mt-8 text-center text-xs text-gray-400'>
        Showing page {currentPage} of {totalPages}- total posts: {posts.lenght}
      </footer>
    </div>
  );
}

export default App
