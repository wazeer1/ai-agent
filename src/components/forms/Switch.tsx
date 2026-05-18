import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  description?: string;
  error?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "success" | "warning" | "destructive";
  containerClassName?: string;
  labelPosition?: "left" | "right";
}

const sizeClasses = {
  sm: {
    track: "h-4 w-7",
    thumb: "h-3 w-3",
    translate: "translate-x-3",
  },
  md: {
    track: "h-5 w-9",
    thumb: "h-4 w-4",
    translate: "translate-x-4",
  },
  lg: {
    track: "h-6 w-11",
    thumb: "h-5 w-5",
    translate: "translate-x-5",
  },
};

const variantClasses = {
  default: {
    checked: "bg-primary",
    unchecked: "bg-input",
  },
  success: {
    checked: "bg-green-500",
    unchecked: "bg-input",
  },
  warning: {
    checked: "bg-yellow-500",
    unchecked: "bg-input",
  },
  destructive: {
    checked: "bg-destructive",
    unchecked: "bg-input",
  },
};

const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      className,
      label,
      description,
      error,
      size = "md",
      variant = "default",
      containerClassName,
      labelPosition = "right",
      id,
      disabled,
      checked,
      onChange,
      ...props
    },
    ref
  ) => {
    const switchId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;
    const sizeConfig = sizeClasses[size];
    const variantConfig = variantClasses[variant];

    const SwitchControl = () => (
      <div className="relative">
        <input
          type="checkbox"
          ref={ref}
          id={switchId}
          className="sr-only"
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          {...props}
        />

        <label
          htmlFor={switchId}
          className={cn(
            "relative inline-flex cursor-pointer rounded-full border-2 border-transparent transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
            sizeConfig.track,
            checked ? variantConfig.checked : variantConfig.unchecked,
            disabled && "opacity-50 cursor-not-allowed",
            className
          )}
        >
          <motion.span
            className={cn(
              "inline-block rounded-full bg-background shadow-lg ring-0 transition-transform",
              sizeConfig.thumb
            )}
            animate={{
              x: checked
                ? sizeConfig.translate.replace("translate-x-", "")
                : "0",
            }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 30,
            }}
          />
        </label>
      </div>
    );

    const LabelContent = () => (
      <div className="flex-1 space-y-1">
        {label && (
          <label
            htmlFor={switchId}
            className={cn(
              "text-sm font-medium leading-none cursor-pointer",
              disabled && "cursor-not-allowed opacity-50"
            )}
          >
            {label}
            {props.required && <span className="text-destructive ml-1">*</span>}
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
    );

    if (!label && !description) {
      return <SwitchControl />;
    }

    return (
      <div
        className={cn(
          "flex items-start gap-3",
          labelPosition === "left" && "flex-row-reverse",
          containerClassName
        )}
      >
        <SwitchControl />
        <LabelContent />
      </div>
    );
  }
);

Switch.displayName = "Switch";

// Switch Group Component
export interface SwitchGroupProps {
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
  variant?: "default" | "success" | "warning" | "destructive";
  className?: string;
  required?: boolean;
}

export const SwitchGroup = ({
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
}: SwitchGroupProps) => {
  const handleSwitchChange = (optionValue: string, checked: boolean) => {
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
          "space-y-4",
          direction === "horizontal" && "flex flex-wrap gap-6 space-y-0"
        )}
      >
        {options.map((option) => (
          <Switch
            key={option.value}
            label={option.label}
            description={option.description}
            checked={value.includes(option.value)}
            onChange={(e) => handleSwitchChange(option.value, e.target.checked)}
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

export { Switch };
