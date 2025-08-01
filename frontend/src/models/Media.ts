export type Media = {
    id: number;
    documentId: string;
    ext: string;
    url: string;
    name: string;
    mime: string;
    formats?: {
        thumbnail?: { url: string };
    };
};