import { useState } from 'react';
import { route } from '../../../vendor/tightenco/ziggy/src/js';
import Layout from '../Layouts/Layout';
import { Head } from '@inertiajs/react';
import { Link, usePage } from '@inertiajs/react';

export default function Home({ posts }) {
  console.log("🔥 Home.jsx loaded!");
  console.log(posts);
  const { flash } = usePage().props
  const { component } = usePage()

  const[flashMsg, setFlashMsg] = useState(flash.message)

  setTimeout(() => {
    setFlashMsg(null)
  }, 2000);

  return (
    <div className="flex flex-col items-center justify-center min-h-[20vh] space-y-6">
      
      <Head title='{component}'/>

      <h1 className="text-5xl font-extrabold text-gray-800">
        Haloo
      </h1>

      { flashMsg && (
        <div className='absolute top-24 right-5 bg-rose-500 p-2 rounded-md shadow-lg text-sm text-white'>
          {flashMsg}
          </div> 
        )}

      { flash.success && (
        <div className='absolute top-24 right-5 bg-green-500 p-2 rounded-md shadow-lg text-sm text-white'>
          {flash.success}
          </div> 
        )}

      {posts?.data?.map((post) => (
        <div key={post.id} className="p-4 border-b">
            <div className="text-sm text-slate-600">
            <span>Posted on: </span>
            <span>{new Date(post.created_at).toLocaleString()}</span>
            </div>
            <p className="font-medium">{post.body}</p>

            {/* <Link href={`/posts/${post.id}`} className='text-link'>Read More...</Link> */}

            <Link href={route('posts.show', post.id)} className='text-link'>Read More...</Link>
        </div>
        ))}


      <div className="flex justify-center mt-6 space-x-1">
        {posts?.links?.map((link, index) => (
            link.url ? (
            <Link
                key={index}
                href={link.url}
                dangerouslySetInnerHTML={{ __html: link.label }}
                className={`px-3 py-1 border rounded-md text-sm transition ${
                link.active
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border-gray-300'
                }`}
            />
            ) : (
            <span
                key={index}
                dangerouslySetInnerHTML={{ __html: link.label }}
                className="px-3 py-1 border rounded-md text-sm text-gray-400 cursor-not-allowed"
            ></span>
            )
        ))}
        </div>


    </div>
  );
}

Home.layout = (page) => <Layout>{page}</Layout>;
