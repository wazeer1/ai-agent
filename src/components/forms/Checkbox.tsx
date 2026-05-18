import { forwardRef, InputHTMLAttributes } from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
  error?: string;
  indeterminate?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "outline";
  containerClassName?: string;
}

const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

const iconSizeClasses = {
  sm: "h-3 w-3",
  md: "h-3.5 w-3.5",
  lg: "h-4 w-4",
};

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      label,
      description,
      error,
      indeterminate = false,
      size = "md",
      variant = "default",
      containerClassName,
      id,
      disabled,
      checked,
      ...props
    },
    ref
  ) => {
    const checkboxId =
      id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className={cn("flex items-start space-x-3", containerClassName)}>
        <div className="relative flex items-center">
          <input
            type="checkbox"
            ref={ref}
            id={checkboxId}
            className="sr-only"
            checked={checked}
            disabled={disabled}
            {...props}
          />

          <label
            htmlFor={checkboxId}
            className={cn(
              "flex items-center justify-center border-2 rounded-md cursor-pointer transition-all duration-200 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
              sizeClasses[size],
              variant === "outline"
                ? "border-input bg-background hover:border-primary"
                : "border-primary",
              checked || indeterminate
                ? variant === "outline"
                  ? "bg-primary border-primary text-primary-foreground"
                  : "bg-primary border-primary text-primary-foreground"
                : variant === "outline"
                  ? "bg-background hover:bg-accent"
                  : "bg-background",
              error && "border-destructive",
              disabled && "opacity-50 cursor-not-allowed",
              className
            )}
          >
            {checked && !indeterminate && (
              <Check className={cn("text-current", iconSizeClasses[size])} />
            )}
            {indeterminate && (
              <Minus className={cn("text-current", iconSizeClasses[size])} />
            )}
          </label>
        </div>

        {(label || description) && (
          <div className="flex-1 space-y-1">
            {label && (
              <label
                htmlFor={checkboxId}
                className={cn(
                  "text-sm font-medium leading-none cursor-pointer",
                  disabled && "cursor-not-allowed opacity-50"
                )}
              >
                {label}
                {props.required && (
                  <span className="text-destructive ml-1">*</span>
                )}
              </label>
            )}
            {description && (
              <p
                className={cn(
                  "text-sm text-muted-foreground",
                  disabled && "opacity-50"
                )}
              >
                {description}
              </p>
            )}
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

// Checkbox Group Component
export interface CheckboxGroupProps {
  options: Array<{
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
  }>;
  value: string[];
  onChange: (value: string[]) => void;
  label?: string;
  error?: string;
  helperText?: string;
  direction?: "horizontal" | "vertical";
  size?: "sm" | "md" | "lg";
  variant?: "default" | "outline";
  className?: string;
  required?: boolean;
}

export const CheckboxGroup = ({
  options,
  value = [],
  onChange,
  label,
  error,
  helperText,
  direction = "vertical",
  size = "md",
  variant = "default",
  className,
  required,
}: CheckboxGroupProps) => {
  const handleCheckboxChange = (optionValue: string, checked: boolean) => {
    if (checked) {
      onChange([...value, optionValue]);
    } else {
      onChange(value.filter((v) => v !== optionValue));
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      {label && (
        <div className="space-y-1">
          <label className="text-sm font-medium leading-none">
            {label}
            {required && <span className="text-destructive ml-1">*</span>}
          </label>
          {helperText && (
            <p className="text-sm text-muted-foreground">{helperText}</p>
          )}
        </div>
      )}

      <div
        className={cn(
          "space-y-3",
          direction === "horizontal" && "flex flex-wrap gap-4 space-y-0"
        )}
      >
        {options.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            description={option.description}
            checked={value.includes(option.value)}
            onChange={(e) =>
              handleCheckboxChange(option.value, e.target.checked)
            }
            disabled={option.disabled}
            size={size}
            variant={variant}
          />
        ))}
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
};

export { Checkbox };
