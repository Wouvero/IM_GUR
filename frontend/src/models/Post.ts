import type {User} from "@models/User.ts";
import type {Media} from "@models/Media.ts";

export type Post = {
    id: number;
    documentId: string;
    title: string;
    user?: User;
    media?: Media;
    thumbnail?: Media;
};