import type {Post} from "@models/Post.ts";

export type PostsResponse = {
    data: Post[],
    meta: {
        pagination: {
            page: number,
            pageCount: number,
            pageSize: number,
            total: number
        }
    }
}
