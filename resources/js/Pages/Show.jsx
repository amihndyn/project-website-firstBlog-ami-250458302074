import { Link, useForm } from '@inertiajs/react';
import { route } from 'ziggy-js'; // ✅ gunakan named import

export default function Show({ post }) {
  const { delete: destroy } = useForm();

  function submit(e) {
    e.preventDefault();
    destroy(route('posts.destroy', post)); // ✅ panggil route dari ziggy
  }

  return (
    <div className="p-4 border-b">
      <div className="text-sm text-slate-600">
        <span>Posted on: </span>
        <span>{new Date(post.created_at).toLocaleString()}</span>
      </div>

      <p className="font-medium">{post.body}</p>

      <div className="flex items-center justify-end gap-2 mt-3">
        <form onSubmit={submit}>
          <button
            type="submit"
            className="bg-red-500 rounded-md text-sm px-4 py-1 text-white hover:bg-red-600"
          >
            Delete
          </button>
        </form>

        {/* <Link
          href={`/posts/${post.id}/edit`}
          className="bg-green-500 rounded-md text-sm px-4 py-1 text-white"
        >
          Update
        </Link> */}
        <Link
          href={route('posts.edit', post)}
          className="bg-green-500 rounded-md text-sm px-4 py-1 text-white"
        >
          Update
        </Link>
      </div>
    </div>
  );
}
