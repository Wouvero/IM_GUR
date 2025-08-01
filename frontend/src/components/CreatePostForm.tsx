import {RiAlertLine, RiArrowLeftLine, RiCloseFill, RiUploadCloud2Line} from "react-icons/ri";
import useUpload from "@hooks/useUpload.ts";

export default function CreatePostForm() {
    const {title, setTitle, file, error, preview, handleFileChange, removeFile, handleSubmit, navigate} = useUpload()

    
    return (
        <div className="mt-4 max-w-xl mx-auto px-4 py-8 bg-[#3c424b] rounded-md">
            {/* Back Button */}
            <button
                onClick={() => navigate("/")}
                className="mb-6 flex items-center text-sm text-white hover:text-gray-200"
            >
                <RiArrowLeftLine className="w-4 h-4 mr-1" />
                Back
            </button>

            <h2 className="text-xl font-semibold mb-4 select-none">Create a New Post</h2>

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Title Input */}
                <div>
                    <label className="block font-semibold mb-1 select-none">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter post title"
                        className="w-full bg-[#272a33] rounded-md px-3 py-2
                        focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:border-indigo-500
                        placeholder:text-white placeholder:text-sm placeholder:font-bold font-bold text-sm"
                        required
                    />
                </div>

                {/* File Upload */}
                <div>
                    <label className="block font-semibold mb-1 select-none">Media (Image or Video)</label>
                    {!preview ? (
                        <label className="bg-[#272a33] border-2 border-dashed border-gray-500
                        flex flex-col items-center justify-center rounded-md p-6 text-center cursor-pointer
                        hover:border-indigo-500 transition">
                            <RiUploadCloud2Line className="w-6 h-6 mb-2 text-white" />
                            <span className="text-sm text-white font-bold">Click to upload</span>
                            <input
                                type="file"
                                accept="image/*,video/*"
                                className="hidden"
                                onChange={handleFileChange}
                                required
                            />
                        </label>
                    ) : (
                        <div className="relative group">
                            {file?.type.startsWith("image/") ? (
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="w-full h-64 object-cover rounded-md"
                                />
                            ) : (
                                <video
                                    src={preview}
                                    controls
                                    className="w-full h-64 rounded-md"
                                />
                            )}
                            <button
                                onClick={removeFile}
                                type="button"
                                className="absolute top-2 right-2 p-1 bg-black/60 rounded-full text-white hover:bg-black/80"
                            >
                                <RiCloseFill size={18}/>
                            </button>
                        </div>
                    )}
                </div>

                {/* Error */}
                {error && (
                    <div className="flex items-center text-sm text-red-600">
                        <RiAlertLine className="w-4 h-4 mr-1" />
                        {error}
                    </div>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition font-semibold"
                >
                    Create Post
                </button>
            </form>
        </div>
    );
}
