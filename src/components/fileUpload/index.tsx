"use client"; // Next.js対策

import "./fileUpload.css";
import "../input/input.css";
import { useState } from "react";
import type { ChangeEvent, DragEvent, FC } from "react";
import { cn } from "@utils/classNames";
import type { Size } from "@/types/types";

export interface FileUploadProps {
    accept?: string;
    multiple?: boolean;
    onChange: (file: File[]) => void;
    size?: Size;
    className?: string;
}

const FileUpload: FC<FileUploadProps> = ({
    accept,
    multiple = false,
    onChange,
    className = "",
    size = "md",
}: FileUploadProps) => {
    const [selectedFiles, setSelectedFiles] = useState<File[] | null>(null);
    const [isDragging, setIsDragging] = useState(false); // ドラッグ状態

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files ? Array.from(e.target.files || []) : null; // e.target.filesを使用
        setSelectedFiles(files);

        if (files) {
            onChange(files);
        }
    };

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files ? Array.from(e.dataTransfer.files || []) : null;
        if (files) {
            onChange(files);
            setSelectedFiles(files);
        }
    };

    return (
        <div
            className={cn(
                "file-upload-wrapper",
                `file-upload-${size}`,
                isDragging && "file-upload-dragging"
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <input
                className={cn("file", className)}
                type="file"
                accept={accept}
                multiple={multiple}
                onChange={handleChange}
            />

            <div className="file-upload-content">
                📁 Click to select files
                <br />
                <span className="file-upload-hint">or drag and drop files here</span>
            </div>

            {selectedFiles && selectedFiles.length > 0 && (
                <div className="selected-files">
                    {selectedFiles.map((file, index) => (
                        <div key={index} className="file-item">
                            📄 {file.name}
                        </div>
                    ))}
                </div>
            )}

            {isDragging && <div className="drag-overlay">📁 Drop files here</div>}
        </div>
    );
};

export default FileUpload;
