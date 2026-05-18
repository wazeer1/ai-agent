import { TextareaHTMLAttributes, forwardRef, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { AlertCircle } from "lucide-react";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  autoResize?: boolean;
  containerClassName?: string;
  maxHeight?: number;
  minHeight?: number;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      autoResize = true,
      containerClassName,
      maxHeight = 200,
      minHeight = 80,
      id,
      ...props
    },
    ref
  ) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const inputId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

    // Auto-resize functionality
    useEffect(() => {
      if (!autoResize) return;

      const textarea = textareaRef.current || (ref as any)?.current;
      if (!textarea) return;

      const adjustHeight = () => {
        textarea.style.height = "auto";
        const scrollHeight = textarea.scrollHeight;
        const newHeight = Math.min(
          Math.max(scrollHeight, minHeight),
          maxHeight
        );
        textarea.style.height = `${newHeight}px`;
      };

      // Adjust height on mount
      adjustHeight();

      // Add event listener
      textarea.addEventListener("input", adjustHeight);
      return () => textarea.removeEventListener("input", adjustHeight);
    }, [autoResize, maxHeight, minHeight, ref]);

    return (
      <div className={cn("space-y-2", containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {label}
            {props.required && <span className="text-destructive ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          <textarea
            id={inputId}
            ref={ref || textareaRef}
            className={cn(
              "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              error && "border-destructive focus-visible:ring-destructive",
              autoResize && "resize-none overflow-hidden",
              className
            )}
            style={autoResize ? { minHeight, maxHeight } : undefined}
            {...props}
          />

          {error && (
            <AlertCircle className="absolute right-3 top-3 h-4 w-4 text-destructive" />
          )}
        </div>

        {(error || helperText) && (
          <div className="space-y-1">
            {error && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {error}
              </p>
            )}
            {helperText && !error && (
              <p className="text-sm text-muted-foreground">{helperText}</p>
            )}
          </div>
        )}

        {/* Character count */}
        {props.maxLength && (
          <div className="text-xs text-muted-foreground text-right">
            {props.value?.toString().length || 0} / {props.maxLength}
          </div>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
