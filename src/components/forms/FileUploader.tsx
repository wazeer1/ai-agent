import { useState, useRef, useCallback, forwardRef } from "react";
import {
  Upload,
  X,
  File,
  Image,
  FileText,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface FileWithPreview extends File {
  preview?: string;
  id: string;
}

export interface FileUploaderProps {
  value?: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSize?: number; // in bytes
  disabled?: boolean;
  label?: string;
  description?: string;
  error?: string;
  className?: string;
  containerClassName?: string;
  showPreview?: boolean;
  allowedTypes?: string[];
  onError?: (error: string) => void;
}

const FileUploader = forwardRef<HTMLInputElement, FileUploaderProps>(
  (
    {
      value = [],
      onChange,
      accept,
      multiple = false,
      maxFiles = 5,
      maxSize = 10 * 1024 * 1024, // 10MB
      disabled = false,
      label,
      description,
      error,
      className,
      containerClassName,
      showPreview = true,
      // allowedTypes = ["image/*", "application/pdf", ".doc", ".docx", ".txt"],
      onError,
    },
    ref
  ) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [files, setFiles] = useState<FileWithPreview[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    // Convert File to FileWithPreview
    const processFiles = useCallback(
      (fileList: FileList | File[]): FileWithPreview[] => {
        const filesArray = Array.from(fileList);
        return filesArray.map((file) => ({
          ...file,
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          preview: file.type.startsWith("image/")
            ? URL.createObjectURL(file)
            : undefined,
        }));
      },
      []
    );

    // Validate files
    const validateFiles = useCallback(
      (files: File[]): { valid: File[]; errors: string[] } => {
        const errors: string[] = [];
        const valid: File[] = [];

        files.forEach((file) => {
          // Check file size
          if (file.size > maxSize) {
            errors.push(
              `${file.name} exceeds maximum size of ${formatFileSize(maxSize)}`
            );
            return;
          }

          // Check file type if specified
          if (accept) {
            const acceptedTypes = accept.split(",").map((type) => type.trim());
            const isValidType = acceptedTypes.some((type) => {
              if (type.startsWith(".")) {
                return file.name.toLowerCase().endsWith(type.toLowerCase());
              }
              if (type.includes("*")) {
                const baseType = type.split("/")[0];
                return file.type.startsWith(baseType);
              }
              return file.type === type;
            });

            if (!isValidType) {
              errors.push(`${file.name} is not an accepted file type`);
              return;
            }
          }

          // Check total file count
          if (!multiple && files.length > 1) {
            errors.push("Only one file is allowed");
            return;
          }

          if (value.length + valid.length >= maxFiles) {
            errors.push(`Maximum ${maxFiles} files allowed`);
            return;
          }

          valid.push(file);
        });

        return { valid, errors };
      },
      [accept, maxSize, maxFiles, multiple, value.length]
    );

    // Handle file selection
    const handleFileSelect = useCallback(
      (selectedFiles: FileList | File[]) => {
        const { valid, errors } = validateFiles(Array.from(selectedFiles));

        if (errors.length > 0) {
          onError?.(errors.join(", "));
          return;
        }

        const newFiles = processFiles(valid);
        const updatedFiles = multiple ? [...value, ...valid] : valid;

        setFiles((prev) => (multiple ? [...prev, ...newFiles] : newFiles));
        onChange(updatedFiles);
      },
      [validateFiles, processFiles, multiple, value, onChange, onError]
    );

    // Handle drag events
    const handleDragOver = useCallback(
      (e: React.DragEvent) => {
        e.preventDefault();
        if (!disabled) {
          setIsDragOver(true);
        }
      },
      [disabled]
    );

    const handleDragLeave = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
    }, []);

    const handleDrop = useCallback(
      (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);

        if (disabled) return;

        const droppedFiles = e.dataTransfer.files;
        if (droppedFiles.length > 0) {
          handleFileSelect(droppedFiles);
        }
      },
      [disabled, handleFileSelect]
    );

    // Handle input change
    const handleInputChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = e.target.files;
        if (selectedFiles && selectedFiles.length > 0) {
          handleFileSelect(selectedFiles);
        }
      },
      [handleFileSelect]
    );

    // Remove file
    const removeFile = useCallback(
      (fileId: string) => {
        const updatedFiles = files.filter((f) => f.id !== fileId);
        const updatedValue = value.filter((f) => {
          const processedFile = files.find(
            (pf) => pf.name === f.name && pf.size === f.size
          );
          return processedFile?.id !== fileId;
        });

        setFiles(updatedFiles);
        onChange(updatedValue);
      },
      [files, value, onChange]
    );

    // Get file icon
    const getFileIcon = (file: FileWithPreview) => {
      if (file.type.startsWith("image/")) return <Image className="h-4 w-4" />;
      if (file.type.includes("pdf")) return <FileText className="h-4 w-4" />;
      return <File className="h-4 w-4" />;
    };

    // Format file size
    const formatFileSize = (bytes: number): string => {
      if (bytes === 0) return "0 Bytes";
      const k = 1024;
      const sizes = ["Bytes", "KB", "MB", "GB"];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };

    return (
      <div className={cn("space-y-4", containerClassName)}>
        {label && (
          <label className="block text-sm font-medium leading-none">
            {label}
          </label>
        )}

        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}

        {/* Upload Area */}
        <div
          className={cn(
            "relative border-2 border-dashed rounded-lg transition-colors",
            isDragOver
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25",
            disabled && "opacity-50 cursor-not-allowed",
            error && "border-destructive",
            className
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            ref={ref || inputRef}
            type="file"
            className="sr-only"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            onChange={handleInputChange}
          />

          <div className="p-8 text-center">
            <Upload
              className={cn(
                "mx-auto h-12 w-12 mb-4",
                isDragOver ? "text-primary" : "text-muted-foreground"
              )}
            />

            <div className="space-y-2">
              <p className="text-sm">
                <button
                  type="button"
                  className="font-medium text-primary hover:text-primary/80 transition-colors"
                  onClick={() => inputRef.current?.click()}
                  disabled={disabled}
                >
                  Click to upload
                </button>{" "}
                or drag and drop
              </p>

              <p className="text-xs text-muted-foreground">
                {accept ? `Accepted: ${accept}` : "Any file type"}
                {maxSize && ` • Max size: ${formatFileSize(maxSize)}`}
                {multiple && ` • Max files: ${maxFiles}`}
              </p>
            </div>
          </div>
        </div>

        {/* File Preview */}
        {showPreview && files.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Selected Files</h4>
            <AnimatePresence mode="popLayout">
              {files.map((file) => (
                <motion.div
                  key={file.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-3 p-3 bg-muted rounded-lg"
                >
                  {file.preview ? (
                    <img
                      src={file.preview}
                      alt={file.name}
                      className="h-10 w-10 object-cover rounded"
                    />
                  ) : (
                    <div className="h-10 w-10 bg-background rounded flex items-center justify-center">
                      {getFileIcon(file)}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(file.size)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFile(file.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                    disabled={disabled}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {error && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <AlertCircle className="h-3 w-3" />
            {error}
          </p>
        )}
      </div>
    );
  }
);

FileUploader.displayName = "FileUploader";

export { FileUploader };
