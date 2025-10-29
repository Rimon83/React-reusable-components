import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { Check, Minus } from "lucide-react";
import React from "react";
import { type HTMLMotionProps, type MotionProps, motion } from "framer-motion";

const variantColors = {
  primary: {
    bg: "bg-blue-600",
    border: "border-blue-600",
    ring: "ring-blue-500",
    glow: "rgba(59,130,246,0.35)",
  },
  success: {
    bg: "bg-green-600",
    border: "border-green-600",
    ring: "ring-green-500",
    glow: "rgba(34,197,94,0.35)",
  },
  danger: {
    bg: "bg-red-600",
    border: "border-red-600",
    ring: "ring-red-500",
    glow: "rgba(239,68,68,0.35)",
  },
  warning: {
    bg: "bg-yellow-500",
    border: "border-yellow-500",
    ring: "ring-yellow-500",
    glow: "rgba(245,158,11,0.35)",
  },
  neutral: {
    bg: "bg-gray-600",
    border: "border-gray-600",
    ring: "ring-gray-500",
    glow: "rgba(107,114,128,0.28)",
  },
} as const;

const checkboxStyles = cva(
  [
    "flex items-center justify-center border-2 rounded bg-white",
    "transition-all duration-200 ease-in-out",
    "focus:outline-none focus:ring-2 focus:ring-offset-1",
    "cursor-pointer relative overflow-hidden",
  ],
  {
    variants: {
      variant: {
        primary: [
          "border-gray-300",
          "hover:border-blue-400",
          variantColors.primary.ring,
        ],
        success: [
          "border-gray-300",
          "hover:border-green-400",
          variantColors.success.ring,
        ],
        danger: [
          "border-gray-300",
          "hover:border-red-400",
          variantColors.danger.ring,
        ],
        warning: [
          "border-gray-300",
          "hover:border-yellow-400",
          variantColors.warning.ring,
        ],
        neutral: [
          "border-gray-300",
          "hover:border-gray-400",
          variantColors.neutral.ring,
        ],
      },
      boxSize: {
        sm: "w-4 h-4 rounded-sm",
        md: "w-5 h-5 rounded-md",
        lg: "w-6 h-6 rounded-lg",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed hover:border-gray-300",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      boxSize: "md",
      disabled: false,
    },
  }
);

// Animation presets
const createAnimationPresets = (
  variant: keyof typeof variantColors = "primary"
) => ({
  scale: {
    initial: { scale: 1 },
    whileTap: { scale: 0.95 },
    whileHover: { scale: 1.05 },
    whileFocus: { scale: 1.05 },
    transition: { type: "spring", stiffness: 400, damping: 20 },
  },
  glow: {
    initial: { boxShadow: "0 0 0 0 transparent" },
    whileFocus: {
      boxShadow: `0 0 0 3px ${variantColors[variant].glow}`,
    },
    whileHover: {
      boxShadow: `0 0 0 2px ${variantColors[variant].glow}`,
    },
    transition: { duration: 0.2 },
  },
  lift: {
    initial: {y: 0},
    whileTap: { y: 0 },
    whileHover: { y: -2 },
    whileFocus: { y: 0 },
    transition: { type: "spring", stiffness: 400, damping: 10 },
  },
});

export type InputProps = HTMLMotionProps<"input"> &
  React.InputHTMLAttributes<HTMLInputElement> & {
    variant?: keyof typeof variantColors;
    boxSize?: "sm" | "md" | "lg";
    label?: string;
    containerClassName?: string;
    labelClassName?: string;
    inputClassName?: string;
    checkedIcon?: React.ReactNode;
    /** Animation preset */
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
    whileFocus?: MotionProps["whileFocus"];
    /** Viewport settings */
    viewport?: MotionProps["viewport"];
  };

const CheckBox: React.FC<InputProps> = ({
  variant = "primary",
  boxSize = "md",
  checked,
  defaultChecked,
  onChange,
  onFocus,
  onBlur,
  disabled = false,
  label,
  required,
  value,
  containerClassName,
  labelClassName,
  inputClassName,
  checkedIcon,
  // Animation
  animationPreset = "scale",
  initial,
  animate,
  transition,
  whileHover,
  whileTap,
  whileInView,
  whileFocus,
  viewport,
  ...props
}) => {
  const [internalChecked, setInternalChecked] = React.useState(
    defaultChecked ?? false
  );

  // Determine if controlled or uncontrolled
  const isControlled = typeof checked === "boolean";
  const isChecked = isControlled ? checked : internalChecked;
  // Get animation presets
  const animationPresets = createAnimationPresets(variant);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const newChecked = e.target.checked;
    if (!isControlled) setInternalChecked(newChecked);
    onChange?.(e);
  };

  // Icon sizes
  const iconSize = { sm: 12, md: 14, lg: 16 }[boxSize];
  const defaultCheckedIcon = <Check size={iconSize} className="text-white" />;
  // const defaultIndeterminateIcon = (
  //   <Minus size={iconSize} className="text-white" />
  // );

  // Track focus on the hidden input so presets that use whileFocus (like "glow")
  // can be applied by updating the animate state of the motion element.
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [isFocused, setIsFocused] = React.useState(false);


  // Handle focus events
  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(e);
  };

   const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
     setIsFocused(false);
     onBlur?.(e);
   };

  // Merge animation props
  const getMotionProps = (): MotionProps => {
    const preset =
      (animationPresets as Record<string, Partial<MotionProps>>)[
        animationPreset
      ] ?? animationPresets.scale;

    // compute initial
    const computedInitial = initial ?? (preset.initial);

    // compute animate:
    // 1) prefer explicit animate prop
    // 2) prefer preset.animate
    // 3) if preset provides whileFocus, use either its value when focused or initial when not focused
    let computedAnimate: any = animate ?? (preset.animate);
    if (!computedAnimate && preset.whileFocus) {
      computedAnimate = isFocused
        ? (preset.whileFocus)
        : computedInitial;
    }

    return {
      initial: computedInitial,
      animate: computedAnimate,
      whileHover: disabled
        ? undefined
        : whileHover ?? (preset.whileHover),
      whileTap: disabled ? undefined : whileTap ?? (preset.whileTap),
      whileFocus: whileFocus ?? (preset.whileFocus),
      transition: transition ?? (preset.transition),
    } as MotionProps;
  };

  const motionProps = getMotionProps();

  return (
    <div
      className={twMerge("flex items-start flex-col gap-1", containerClassName)}
    >
      <label
        className={twMerge(
          "flex justify-center items-center gap-3 cursor-pointer group",
          disabled && "cursor-not-allowed"
        )}
      >
        <input
          ref={inputRef}
          type="checkbox"
          checked={isChecked}
          disabled={disabled}
          onChange={handleChange}
          value={value}
          className="sr-only"
          {...props}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        <motion.div
          className={twMerge(
            checkboxStyles({ variant, boxSize, disabled }),
            inputClassName
          )}
          // animate={{
          //   scale: disabled ? 1 : isChecked ? 1.05 : 1,
          // }}
          // transition={{ duration: 0.15 }}
          data-testid="checkbox-box"
          {...motionProps}

        >
          {(isChecked) && (
            <motion.div
              className={twMerge(
                "absolute inset-0 rounded",
                variantColors[variant].bg
              )}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}

          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{
              scale: isChecked ? 1 : 0,
              rotate: isChecked ? 0 : -180,
            }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="flex items-center justify-center relative z-10"
          >
            { isChecked
              ? checkedIcon || defaultCheckedIcon
              : null}
          </motion.div>
        </motion.div>

        {label && (
          <span
            className={twMerge(
              "text-sm font-medium text-gray-700",
              disabled && "text-gray-400 group-hover:text-gray-400",
              labelClassName
            )}
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </span>
        )}
      </label>
    </div>
  );
};

export default CheckBox;
