import {useState, useCallback} from 'react';
import * as React from "react";
import { splitFiles } from '@utils/fileUtils';

import {useNavigate} from "react-router";
import {useFiles} from "@context/FileManager/useFile.ts";

export function useFileUpload() {
    const { files, setFiles } = useFiles();

    const [url, setUrl] = useState<string>("");
    const [isDragging, setIsDragging] = useState(false);
    const navigate = useNavigate();

    // Manual upload
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selected = event.target.files;
        if (!selected || selected.length === 0) return;
        processFiles(Array.from(selected));
        navigate("/");
    };

    // Drop upload
    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        processFiles(Array.from(event.dataTransfer.files));
        setIsDragging(false);
        navigate("/");
    }

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault(); // Necessary to allow drop
        if (!isDragging) setIsDragging(true);
    };

    const handleDragLeave = () => setIsDragging(false);

    const processFiles = useCallback((incomingFiles: File[]) => {
        const { accepted, unsupported } = splitFiles(incomingFiles, files);

        if (unsupported.length > 0) {
            alert(`These files are unsupported:\n${unsupported.map(f => f.name).join(', ')}`);
        }

        if (accepted.length > 0) {
            setFiles((prev) => [...prev, ...accepted]);
        }
    }, [files, setFiles]);

    // URL
    const handleUrlChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log(event.target.value)
        setUrl(event.target.value);
    };

    const handleUrlPaste = () => {};


    return {
        url,
        handleUrlChange,
        handleUrlPaste,
        files,
        setFiles,
        isDragging,
        setIsDragging,
        processFiles,
        handleFileChange,
        handleDrop,
        handleDragOver,
        handleDragLeave,
    };
}