import {useParams} from "react-router";
import {useEffect, useState} from "react";
import {getPost} from "@api/posts.ts";
import useAuth from "@hooks/useAuth.ts";
import type {Post} from "@models/Post.ts";
import {BASE_URL} from "@api/axios.ts";

const PostPage = () => {
    const { auth } = useAuth();
    const { postDocumentId } = useParams<{ postDocumentId: string }>();
    const [post, setPost] = useState<Post | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                const response = await getPost(postDocumentId!, auth.accessToken);

                const post= response.data.data
                setPost(post);
                setLoading(false);
            } catch (e: any) {
                setError(e.message || "Failed to fetch post.");
                setLoading(false);
            }
        };

        if (postDocumentId) {
            fetchPost();
        }
    }, [postDocumentId, auth.accessToken]);

    if (loading) {
        return <div className="text-white text-xl">Loading...</div>;
    }

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    return (
        <div className="min-h-screen w-5/6 flex flex-col items-center justify-center text-center px-4 m-auto">
            <h1 className="text-5xl font-bold text-white mb-4">{post?.title}</h1>

            <div className="w-2/3 flex items-center justify-center">
                {post?.media && (
                    <div className="mb-4">
                        {post.media.mime.startsWith("video/") ? (
                            <video
                                autoPlay
                                controls
                                className="max-w-full rounded-lg"
                                src={`${BASE_URL}${post.media.url}`}
                            />
                        ) : (
                            <img
                                src={`${BASE_URL}${post.media.url}`}
                                alt={post.media.name}
                                className="max-w-xs rounded-lg"
                            />
                        )}
                    </div>
                )}
            </div>


            {post?.user && (
                <p className="text-white text-lg">
                    Posted by <span className="font-semibold">@{post.user.username}</span>
                </p>
            )}
        </div>
    );
};

export default PostPage;
