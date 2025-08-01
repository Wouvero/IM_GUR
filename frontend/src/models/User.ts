import type {Media} from "@models/Media.ts";

export type User = {
    id: number;
    documentId: string;
    email: string;
    username: string;
    avatar?: Media;
};
