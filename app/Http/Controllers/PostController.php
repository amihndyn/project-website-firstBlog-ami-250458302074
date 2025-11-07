<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::latest()->paginate(5);
        return Inertia::render('Home', [
            'posts' => $posts,
        ]);
    }

    public function create()
    {
        return inertia('Create');
    }

    public function store(Request $request)
    {
        sleep(2);
        $fields = $request->validate([
            'body' => ['required']
        ]);

        Post::create($fields);

        return redirect('/')->with('success', 'Post berhasil dibuat!');
    }

    public function show(Post $post)
    {
        return Inertia::render('Show', ['post' => $post]);
    }

    public function destroy(Post $post)
    {
        $post->delete();
        return redirect('/')->with('message', 'The Post Was Deleted!');
    }

    public function edit(Post $post){
        return inertia('Edit', ['post' => $post]);
    }

    public function update(Request $request, Post $post){
        sleep(1);

        $fields = $request->validate([
            'body' => ['required']
        ]);

        $post->update($fields);

        return redirect('/')->with('success', 'The Post Was Updated Successfully!');
    }
}
