import { forwardRef, useState } from "react";
import { cn } from "@/lib/utils";
import { User } from "lucide-react";

export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  fallback?: string | React.ReactNode;
  className?: string;
  onClick?: () => void;
  status?: "online" | "offline" | "away" | "busy";
  showStatus?: boolean;
  rounded?: boolean;
}

const sizeClasses = {
  xs: "h-6 w-6 text-xs",
  sm: "h-8 w-8 text-sm",
  md: "h-10 w-10 text-base",
  lg: "h-12 w-12 text-lg",
  xl: "h-16 w-16 text-xl",
  "2xl": "h-24 w-24 text-2xl",
};

const statusClasses = {
  online: "bg-green-500",
  offline: "bg-gray-400",
  away: "bg-yellow-500",
  busy: "bg-red-500",
};

const statusSizes = {
  xs: "h-1.5 w-1.5",
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5",
  lg: "h-3 w-3",
  xl: "h-4 w-4",
  "2xl": "h-5 w-5",
};

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      size = "md",
      fallback,
      className,
      onClick,
      status,
      showStatus = false,
      rounded = true,
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = useState(false);

    const handleImageError = () => {
      setImageError(true);
    };

    const shouldShowImage = src && !imageError;

    const getFallbackContent = () => {
      if (fallback) {
        if (typeof fallback === "string") {
          return (
            <span className="font-medium text-current select-none">
              {fallback.charAt(0).toUpperCase()}
            </span>
          );
        }
        return fallback;
      }

      return <User className="h-1/2 w-1/2 text-muted-foreground" />;
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden bg-muted",
          sizeClasses[size],
          rounded ? "rounded-full" : "rounded-md",
          onClick && "cursor-pointer hover:opacity-80 transition-opacity",
          className
        )}
        onClick={onClick}
        {...props}
      >
        {shouldShowImage ? (
          <img
            src={src}
            alt={alt}
            className={cn(
              "h-full w-full object-cover",
              rounded ? "rounded-full" : "rounded-md"
            )}
            onError={handleImageError}
          />
        ) : (
          <div className="flex items-center justify-center h-full w-full bg-muted text-muted-foreground">
            {getFallbackContent()}
          </div>
        )}

        {/* Status indicator */}
        {showStatus && status && (
          <span
            className={cn(
              "absolute bottom-0 right-0 block rounded-full ring-2 ring-background",
              statusClasses[status],
              statusSizes[size]
            )}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";

// Avatar Group Component
export interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  className?: string;
  spacing?: "tight" | "normal" | "loose";
  showCount?: boolean;
}

export const AvatarGroup = ({
  children,
  max = 5,
  size = "md",
  className,
  spacing = "normal",
  showCount = true,
}: AvatarGroupProps) => {
  const childrenArray = React.Children.toArray(children);
  const visibleChildren = childrenArray.slice(0, max);
  const hiddenCount = childrenArray.length - max;

  const spacingClasses = {
    tight: "-space-x-1",
    normal: "-space-x-2",
    loose: "-space-x-1",
  };

  const borderSizes = {
    xs: "ring-1",
    sm: "ring-1",
    md: "ring-2",
    lg: "ring-2",
    xl: "ring-2",
    "2xl": "ring-4",
  };

  return (
    <div
      className={cn("flex items-center", spacingClasses[spacing], className)}
    >
      {visibleChildren.map((child, index) => (
        <div
          key={index}
          className={cn("ring-background", borderSizes[size])}
          style={{ zIndex: visibleChildren.length - index }}
        >
          {child}
        </div>
      ))}

      {hiddenCount > 0 && showCount && (
        <div
          className={cn(
            "flex items-center justify-center bg-muted text-muted-foreground ring-background rounded-full",
            sizeClasses[size],
            borderSizes[size]
          )}
          style={{ zIndex: 0 }}
        >
          <span className="text-xs font-medium">+{hiddenCount}</span>
        </div>
      )}
    </div>
  );
};

// Avatar with dropdown menu
export interface AvatarWithMenuProps extends AvatarProps {
  menuItems?: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    destructive?: boolean;
    disabled?: boolean;
  }>;
  menuPosition?: "bottom-left" | "bottom-right" | "top-left" | "top-right";
}

export const AvatarWithMenu = ({
  menuItems = [],
  menuPosition = "bottom-right",
  ...avatarProps
}: AvatarWithMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const positionClasses = {
    "bottom-left": "top-full left-0 mt-2",
    "bottom-right": "top-full right-0 mt-2",
    "top-left": "bottom-full left-0 mb-2",
    "top-right": "bottom-full right-0 mb-2",
  };

  return (
    <div className="relative">
      <Avatar
        {...avatarProps}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(avatarProps.className, "cursor-pointer")}
      />

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu */}
          <div
            className={cn(
              "absolute z-20 w-48 bg-popover border border-border rounded-md shadow-lg py-1",
              positionClasses[menuPosition]
            )}
          >
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  item.onClick();
                  setIsOpen(false);
                }}
                disabled={item.disabled}
                className={cn(
                  "flex items-center gap-2 w-full px-3 py-2 text-left text-sm transition-colors",
                  item.destructive
                    ? "text-destructive hover:bg-destructive/10"
                    : "hover:bg-accent",
                  item.disabled && "opacity-50 cursor-not-allowed"
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
