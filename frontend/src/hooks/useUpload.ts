import React, {useCallback, useState} from "react";
import {useNavigate} from "react-router";
import useAuth from "@hooks/useAuth.ts";
import {createMedia} from "@api/upload.ts";
import {createPost} from "@api/posts.ts";


const useUpload = () => {
    const navigate = useNavigate();
    const {auth} = useAuth()

    const [title, setTitle] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const maxSizeMB = 10;
    const maxSize = maxSizeMB * 1024 * 1024;

    /** Extracts a thumbnail blob from a video file. */
    const createThumbnailFromVideo = (videoFile: File): Promise<Blob> => {
        return new Promise((resolve, reject) => {
            const video = document.createElement("video");

            video.preload = "metadata";
            video.src = URL.createObjectURL(videoFile);
            video.muted = true;
            video.playsInline = true;
            video.crossOrigin = "anonymous";

            video.addEventListener("loadeddata", () => {
                video.currentTime = 1;
            });

            video.addEventListener("seeked", () => {
                const canvas = document.createElement("canvas");
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;

                const ctx = canvas.getContext("2d");
                if (!ctx) return reject("Failed to get canvas context");

                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                canvas.toBlob((blob) => {
                    if (blob) resolve(blob);
                    else reject("Failed to convert canvas to blob");
                }, "image/jpeg", 0.8);
            });

            video.onerror = (err) => {
                reject("Video error: " + err);
            };
        });
    };

    /** Converts a GIF file into a static image thumbnail. */
    const gifToStaticImg = (gifFile: File): Promise<Blob> => {
        return new Promise((resolve, reject) => {
            const img = document.createElement("img");
            img.src = URL.createObjectURL(gifFile);
            img.crossOrigin = "anonymous"; // helpful if GIF is from remote source

            img.onload = () => {
                const canvas = document.createElement("canvas");
                canvas.width = img.width;
                canvas.height = img.height;

                const ctx = canvas.getContext("2d");
                if (!ctx) return reject("Failed to get canvas context");

                ctx.drawImage(img, 0, 0);
                canvas.toBlob((blob) => {
                    if (blob) resolve(blob);
                    else reject("Failed to convert canvas to blob");
                }, "image/jpeg", 0.8);
            };

            img.onerror = (err) => {
                reject("GIF load error: " + err);
            };
        });
    };

    /** Handles file input change */
    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (!selected) return;

        const validTypes = ["image/", "video/"];
        const isValidType = validTypes.some(type => selected.type.startsWith(type));
        if (!isValidType) {
            setError("Only image or video files are allowed.");
            return;
        }

        if (selected.size > maxSize) {
            setError(`File exceeds ${maxSizeMB}MB.`);
            return;
        }

        setFile(selected);
        setPreview(URL.createObjectURL(selected));
        setError(null);
    }, [maxSize]);

    const removeFile = () => {
        setFile(null);
        setPreview(null);
    };

    /** Handles actual media and post creation */
    const handleCreatePost = async (): Promise<void> => {
        if (!title || !file) {
            throw new Error("Title and media are required.");
        }

        if (!auth?.user?.id || !auth?.accessToken) {
            throw new Error("You must be logged in to post.");
        }

        const formData = new FormData();
        formData.append("files", file);

        // const uploadRes = await axios.post("/api/upload", formData, {
        //     headers: {
        //         Authorization: `Bearer ${auth.accessToken}`,
        //         "Content-Type": "multipart/form-data",
        //     },
        // });

        const uploadRes = await createMedia(formData, auth.accessToken)
        const uploadedFile = uploadRes.data?.[0];
        if (!uploadedFile?.id) throw new Error("Media upload failed.");

        let thumbnailId: number | null = null;

        if (file.type.startsWith("video/")) {
            const blob = await createThumbnailFromVideo(file);
            const thumbFile = new File([blob], "video-thumb.jpg", { type: "image/jpeg" });

            const thumbForm = new FormData();
            thumbForm.append("files", thumbFile);


            // const thumbUploadRes = await axios.post("/api/upload", thumbForm, {
            //     headers: {
            //         Authorization: `Bearer ${auth.accessToken}`,
            //         "Content-Type": "multipart/form-data",
            //     },
            // });

            const thumbUploadRes = await createMedia(thumbForm, auth.accessToken)
            thumbnailId = thumbUploadRes.data?.[0]?.id ?? null;
        } else if (file.type === "image/gif") {
            const gifBlob = await gifToStaticImg(file);
            const gifThumb = new File([gifBlob], "gif-thumb.jpg", { type: "image/jpeg" });

            const gifForm = new FormData();
            gifForm.append("files", gifThumb);

            // const gifUploadRes = await axios.post("/api/upload", gifForm, {
            //     headers: {
            //         Authorization: `Bearer ${auth.accessToken}`,
            //         "Content-Type": "multipart/form-data",
            //     },
            // });
            const gifUploadRes = await createMedia(gifForm, auth.accessToken)
            thumbnailId = gifUploadRes.data?.[0]?.id ?? null;
        }

        // const payload = {
        //     data: {
        //         title,
        //         media: uploadedFile.id,
        //         user: auth.user.id,
        //         ...(thumbnailId && { thumbnail: thumbnailId }),
        //     },
        // };

        // const postRes = await axios.post("/api/posts", payload, {
        //     headers: { Authorization: `Bearer ${auth.accessToken}` },
        // });

        const postRes = await createPost({
                title,
                mediaId: uploadedFile.id,
                userId: auth.user.id,
                thumbnailId,
            },
            auth.accessToken)

        if (!(postRes.status === 200 || postRes.status === 201)) {
            throw new Error("Failed to create post.");
        }
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await handleCreatePost();
            setTitle("");
            setFile(null);
            setPreview(null);
            setError(null);
            navigate("/");
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("An unexpected error occurred.");
            }
        }
    };

    return {title, setTitle, file, error, preview, handleFileChange, removeFile, handleSubmit, navigate}
}

export default useUpload