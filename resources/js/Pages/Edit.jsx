import { useForm } from "@inertiajs/react";
import { Head } from '@inertiajs/react';
import { route } from '../../../vendor/tightenco/ziggy/src/js';


export default function Create({ post }){
    const { data, setData, put, errors, processing } = useForm({
        body: post.body,
    });

    function submit(e){
        e.preventDefault();
        put(route('posts.update', post.id));
    }

    return (
        <>
            <Head title="Create Edit" />
            <h1 className="title">Update your post</h1>

            <div className="w-1/2 mx-auto">
                <form onSubmit={submit}>
                    <textarea
                        rows='10'
                        value={data.body}
                        onChange={(e) => setData('body', e.target. value)}
                        className={errors.body && '!ring-red-500'}
                        >
                    </textarea>

                    { errors.body && <p className="error">{errors.body}</p> }

                    <button className="primary-btn mt-4" disabled={processing} >Update Post</button>
                </form>
            </div>
        </>
    )
}