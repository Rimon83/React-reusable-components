import React from "react";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { Loader2} from "lucide-react";
import { motion, type HTMLMotionProps, type MotionProps } from "framer-motion";

// Color mapping for dynamic glow effects
const variantColors = {
  primary: {
    bg: "bg-blue-600",
    hover: "hover:bg-blue-700",
    glow: "rgba(59, 130, 246, 0.7)", // blue-500
  },
  secondary: {
    bg: "bg-gray-100",
    hover: "hover:bg-gray-200", 
    glow: "rgba(156, 163, 175, 0.7)", // gray-400
  },
  danger: {
    bg: "bg-red-600",
    hover: "hover:bg-red-700",
    glow: "rgba(239, 68, 68, 0.7)", // red-500
  },
  success: {
    bg: "bg-green-600", 
    hover: "hover:bg-green-700",
    glow: "rgba(34, 197, 94, 0.7)", // green-500
  },
  warning: {
    bg: "bg-yellow-500",
    hover: "hover:bg-yellow-600",
    glow: "rgba(245, 158, 11, 0.7)", // yellow-500
  },
  ghost: {
    bg: "bg-transparent",
    hover: "hover:bg-gray-100",
    glow: "rgba(156, 163, 175, 0.7)", // gray-400
  },
  link: {
    bg: "bg-transparent",
    hover: "hover:text-blue-700",
    glow: "rgba(59, 130, 246, 0.7)", // blue-500
  },
} as const;

const buttonStyles = cva(
  [
    "inline-flex items-center justify-center",
    "font-semibold",
    "cursor-pointer",
    "transition-all duration-200 ease-in-out",
    "focus:outline-none focus:ring-2 focus:ring-offset-2",
    "active:scale-95",
  ],
  {
    variants: {
      variant: {
        primary: [
          variantColors.primary.bg,
          "text-white",
          variantColors.primary.hover,
          "focus:ring-blue-500",
          "shadow-sm",
        ],
        secondary: [
          variantColors.secondary.bg,
          "text-gray-900",
          variantColors.secondary.hover,
          "focus:ring-gray-500",
          "border border-gray-300",
          "shadow-sm",
        ],
        danger: [
          variantColors.danger.bg,
          "text-white",
          variantColors.danger.hover,
          "focus:ring-red-500",
          "shadow-sm",
        ],
        success: [
          variantColors.success.bg,
          "text-white",
          variantColors.success.hover,
          "focus:ring-green-500",
          "shadow-sm",
        ],
        warning: [
          variantColors.warning.bg,
          "text-white",
          variantColors.warning.hover,
          "focus:ring-yellow-500",
          "shadow-sm",
        ],
        ghost: [
          variantColors.ghost.bg,
          "text-gray-700",
          variantColors.ghost.hover,
          "focus:ring-gray-500",
        ],
        link: [
          variantColors.link.bg,
          "text-blue-600",
          variantColors.link.hover,
          "hover:underline",
          "focus:ring-blue-500",
          "p-0",
        ],
      },
      size: {
        xs: "px-2 py-2 text-xs",
        sm: "px-4 py-2 text-sm",
        md: "px-8 py-2 text-base",
        lg: "px-16 py-2 text-lg",
        xl: "px-32 py-2 text-xl",
        circle: "p-2"
      },
      width: {
        auto: "w-auto",
        full: "w-full",
        fit: "w-fit",
      },
      rounded: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
      shadow: {
        none: "shadow-none",
        sm: "shadow-sm",
        md: "shadow-md",
        lg: "shadow-lg",
      },
      animation: {
        none: "",
        pulse: "animate-pulse",
        bounce: "animate-bounce",
      },

      circleSize: {
        sm: "w-8 h-8 rounded-full",
        md: "w-10 h-10 rounded-full",
        lg: "w-12 h-12 rounded-full",
        none: "",
      },

      disabled: { true: "bg-gray-300 cursor-not-allowed hover:bg-gray-300" },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
      width: "auto",
      rounded: "md",
      shadow: "sm",
      animation: "none",
    },
  }
);
// Create Animation presets
const createAnimationPresets = (
  variant: keyof typeof variantColors = "primary"
) => ({
  scale: {
    initial: { scale: 1 },
    animate: { scale: 1 },
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
  },
  lift: {
    initial: { y: 0 },
    animate: { y: 0 },
    whileHover: { y: -2 },
    whileTap: { y: 0 },
  },
  glow: {
    initial: { boxShadow: `0 0 0 0 ${variantColors[variant].glow}` },
    animate: { boxShadow: `0 0 0 0 ${variantColors[variant].glow}` },
    whileHover: { boxShadow: `0 0 20px 5px ${variantColors[variant].glow}` },
  },
  shake: {
    initial: { x: 0 },
    animate: { x: 0 },
    whileHover: {
      x: [0, -5, -10, -10, -5, 0, 5, 10, 10, 5, 0],
      transition: { duration: 0.5 },
    },
  },
});

export type ButtonProps =  HTMLMotionProps<'button'> &
    React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** The visual style variant of the button */
  variant?:
    | "primary"
    | "secondary"
    | "danger"
    | "success"
    | "warning"
    | "ghost"
    | "link";
  /** The size of the button */
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "circle";
  /** The width behavior of the button */
  width?: "auto" | "full" | "fit";
  /** The border radius of the button */
  rounded?: "none" | "sm" | "md" | "lg" | "full";
  /** The shadow intensity of the button */
  shadow?: "none" | "sm" | "md" | "lg";
  /**make button circleSize */
  circleSize?: "sm" | "md" | "lg" | "none";
  /** Loading state */
  loading?: boolean;
  /** Icon component from Lucide or similar */
  icon?: React.ReactNode;
  /** Position of the icon relative to the text */
  iconPosition?: "left" | "right";
  /** Loading text to display when loading */
  loadingText?: string;
  animation?: "none" | "pulse" | "bounce";
  animationPreset?: keyof ReturnType<typeof createAnimationPresets>;
  /** Custom initial animation state */
  initial?: MotionProps["initial"];
  /** Custom animate state */
  animate?: MotionProps["animate"];
  /** Custom transition */
  transition?: MotionProps["transition"];
  /** While hover animation */
  whileHover?: MotionProps["whileHover"];
  /** While tap animation */
  whileTap?: MotionProps["whileTap"];
  /** While in view animation */
  whileInView?: MotionProps["whileInView"];
  /** Viewport settings */
  viewport?: MotionProps["viewport"];
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  variant,
  size,
  width,
  className,
  rounded,
  shadow,
  circleSize,
  children,
  disabled = false,
  loading = false,
  icon : Icon,
  iconPosition = "left",
  loadingText = "",
  animation,
  animationPreset,
  initial,
  animate,
  transition,
  whileHover,
  whileTap,
  whileInView,
  viewport,
  onClick,
  ...props
}) => {
  const mergedClassNames = twMerge(
    buttonStyles({
      variant,
      size,
      width,
      rounded,
      shadow,
      disabled,
      circleSize,
      animation,
    }),
    className
  );
  // const hasChildren = React.Children.count(children) > 0;
  const isDisabled = disabled || loading;
  const animationPresets = createAnimationPresets(variant)

  // Merge animation props with presets
  const getAnimationProps = (): MotionProps => {
    const preset: MotionProps = animationPreset
      ? animationPresets[animationPreset]
      : {};

    return {
      initial: initial || preset?.initial || { scale: 1 },
      animate: animate || preset?.animate || { scale: 1 },
      whileHover: whileHover || preset?.whileHover,
      whileTap: whileTap || preset?.whileTap,
      transition: transition ||
        preset?.transition || { type: "spring", stiffness: 400, damping: 17 },
      whileInView,
      viewport,
    };
  };

  const motionProps = getAnimationProps();


  return (
    <motion.button
      {...props}
      className={mergedClassNames}
      disabled={isDisabled}
      onClick={onClick}
      {...motionProps}
    >
      {loading && loadingText ? (
        <div className="flex gap-2 justify-center items-center">
          <Loader2 className="animate-spin" data-testid="loading-spinner" />
          <span>{loadingText}</span>
        </div>
      ) : loading && !loadingText ? (
        <Loader2 className="animate-spin" data-testid="loading-spinner" />
      ) : children && iconPosition === "left" && Icon ? (
        <div className="flex gap-2 justify-center items-center">
          <span data-testId="icon">{Icon}</span>
          <span>{children}</span>
        </div>
      ) : children && iconPosition === "right" && Icon ? (
        <div className="flex gap-2 justify-center items-center">
          <span>{children}</span>
          <span data-testId="icon">{Icon}</span>
        </div>
      ) : !children && Icon ? (
        <span data-testId="icon">{Icon}</span>
      ) : (
        <span>{children}</span>
      )}
    </motion.button>
  );
};

export default Button;
