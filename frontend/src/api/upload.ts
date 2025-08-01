import axios from "@api/axios.ts";

export const createMedia = async (
    formData: FormData,
    accessToken: string,
    signal?: AbortSignal
) => {
    return await axios.post("/api/upload", formData, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "multipart/form-data",
        },
        signal,
    });
};