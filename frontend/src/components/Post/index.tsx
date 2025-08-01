import type {Post as PostType} from "@models/Post";
import type {Media} from "@models/Media.ts";
import {BASE_URL} from "@api/axios.ts";
import React from "react";
import {RiAtLine} from "react-icons/ri";

type PostProps = {
    post: PostType;
    autoPlay: boolean,
    uniform: boolean
};


const Post = React.forwardRef<HTMLDivElement, PostProps>(({post, autoPlay, uniform}, ref) => {

    const mediaContent = (media?: Media, thumbnail?: Media) => {
        if (!media) return null;

        const mime = media.mime.toLowerCase();
        const URL: string = media.url;
        const THUMBNAIL_URL: string | undefined = thumbnail?.url;

        const FULL_URL: string = `${BASE_URL}${URL}`;
        const FULL_THUMBNAIL_URL: string = THUMBNAIL_URL ? `${BASE_URL}${THUMBNAIL_URL}` : "";


        if (mime.startsWith("video/")) {
            return (
                autoPlay ? (
                    <video
                        autoPlay={true}
                        loop={true}
                        muted={true}
                        playsInline={true}
                        draggable={false}
                        className="video"
                    >
                        <source src={FULL_URL} type={mime}/>
                        Your browser does not support the video tag.
                    </video>
                ) : (
                    <img
                        src={FULL_THUMBNAIL_URL}
                        alt={post.title}
                        className="image"
                    />
                )
            );
        }

        if (mime === "image/gif") {
            return (
                <img
                    src={autoPlay ? FULL_URL : FULL_THUMBNAIL_URL}
                    alt={media.name}
                    className="image"
                />
            )
        }

        return (
            <img
                src={FULL_URL}
                alt={media.name}
                className="image"
            />
        );
    };

    return (
        <a href={`/posts/${post.documentId}`}>
            <div ref={ref ?? undefined} className="post-item-container">
                <div
                    className={`image-container ${uniform ? "image-container__aspect-square" : "image-container__aspect-auto"} `}>
                    {mediaContent(post.media, post.thumbnail)}
                    {!autoPlay && <div className="post-item__image-video">{post.media?.ext}</div>}
                </div>
                <div className="post-Item__title-wrap">
                    <h2 className="post_item__title">{post.title}</h2>
                    {post.user &&
                        <h6 className="flex items-center text-sm text-gray-50 mb-2"><RiAtLine/>{post.user.username}
                        </h6>}
                </div>
            </div>
        </a>
    )
});

export default Post
