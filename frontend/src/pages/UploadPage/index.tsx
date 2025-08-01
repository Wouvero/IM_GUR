import {useEffect} from "react";
import "./Upload.css"
import CreatePostForm from "@components/CreatePostForm.tsx";


function UploadPage() {
    useEffect(() => {
        document.title = "Upload";
    }, []);

    return <CreatePostForm/>
}

export default UploadPage