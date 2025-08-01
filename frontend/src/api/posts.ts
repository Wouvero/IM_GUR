import axios from "@api/axios.ts";
// import type {PostsResponse} from "@models/PostsResponse.ts";
// import type {User} from "@models/User.ts";
// import type {Post} from "@models/Post.ts";

export type CreatePostPayload = {
    title: string
    mediaId: number
    userId: number
    thumbnailId?: number | null
}


export const getPosts = async (pageNumber = 1, pageSize = 25, populate= "*", accessToken?: string, signal?: AbortSignal) => {
    const response = await axios.get("/api/posts", {
        headers: { Authorization: `Bearer ${accessToken}` },
        params: {
            populate: populate,
            "pagination[page]": pageNumber,
            "pagination[pageSize]": pageSize,
        },
        signal
    });
    return response.data
}

export const getPost = async (postDocumentId: string, accessToken?: string, signal?: AbortSignal) => {
    return await axios.get(`/api/posts/${postDocumentId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        params: { populate: "*" },
        signal
    });
}

export const createPost = async (
    payload: CreatePostPayload,
    accessToken: string,
    signal?: AbortSignal
) => {
    const postPayload = {
        data: {
            title: payload.title,
            media: payload.mediaId,
            user: payload.userId,
            ...(payload.thumbnailId && { thumbnail: payload.thumbnailId }),
        },
    };

    return await axios.post("/api/posts", postPayload, {
        headers: { Authorization: `Bearer ${accessToken}` },
        signal,
    });
};
