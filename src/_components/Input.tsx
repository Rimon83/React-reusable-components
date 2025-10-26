// npm install lodash.debounce
// npm install --save-dev @types/lodash.debounce


import { cva } from "class-variance-authority";
import { type HTMLMotionProps, type MotionProps, motion } from "framer-motion";
import { AlertCircle, Check, Eye, EyeOff } from "lucide-react";
import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import debounce from "lodash.debounce";


// Color mapping for dynamic effects
const variantColors = {
  primary: {
    border: "border-gray-300",
    focus: "focus:border-blue-500 focus:ring-blue-500",
    glow: "rgba(59, 130, 246, 0.3)",
  },
  success: {
    border: "border-green-300",
    focus: "focus:border-green-500 focus:ring-green-500",
    glow: "rgba(34, 197, 94, 0.3)",
  },
  error: {
    border: "border-red-300",
    focus: "focus:border-red-500 focus:ring-red-500",
    glow: "rgba(239, 68, 68, 0.3)",
  },
  warning: {
    border: "border-yellow-300",
    focus: "focus:border-yellow-500 focus:ring-yellow-500",
    glow: "rgba(245, 158, 11, 0.3)",
  },
} as const;

const inputStyles = cva(
  [
    "px-8 py-2",
    "border rounded-lg",
    "bg-white",
    "text-gray-900",
    "placeholder-gray-500 dark:placeholder-gray-400",
    "transition-all duration-200 ease-in-out",
    "focus:outline-none focus:ring-2 focus:ring-offset-1",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    "read-only:bg-gray-50 read-only:cursor-default",
    "relative",
  ],
  {
    variants: {
      variant: {
        primary: [variantColors.primary.border, variantColors.primary.focus],
        success: [variantColors.success.border, variantColors.success.focus],
        error: [variantColors.error.border, variantColors.error.focus],
        warning: [variantColors.warning.border, variantColors.warning.focus],
      },

      width: {
        auto: "w-full",
        full: "w-full",
        fit: "w-fit",
      },
      disabled: { true: "bg-gray-300 cursor-not-allowed hover:bg-gray-300" },
    },
    defaultVariants: {
      variant: "primary",
      width: "auto",
    },
  }
);

// Animation presets factory
const createAnimationPresets = (
  variant: keyof typeof variantColors = "primary"
) => ({
  subtle: {
    initial: { y: 0, scale: 1 },
    whileFocus: { y: -1, scale: 1.01 },
  },
  lift: {
    initial: { y: 0 },
    whileFocus: {
      y: -4,
    },
  },
  glow: {
    initial: { boxShadow: "0 0 0 0 transparent" },
    whileFocus: {
      boxShadow: `0 0 20px 5px ${variantColors[variant].glow}`,
    },
  },
});

export type InputProps = HTMLMotionProps<"input"> &
  React.InputHTMLAttributes<HTMLInputElement> & {
    type?: "text" | "password" | "email" | "number" | "tel" | "url" | "search";
    variant?: "primary" | "success" | "error" | "warning";
    width?: "auto" | "full" | "fit";
    // Label & Helper text
    label?: string;
    helperText?: string;
    errorMessage?: string;

    // Customization
    containerClassName?: string;
    labelClassName?: string;
    helperClassName?: string;

    // Validation & States
    required?: boolean;
    loading?: boolean;
    disabled?: boolean;
    readOnly?: boolean;

    // pattern and messages
    patternTest?: RegExp;
    successMessageText?: string;
    errorMessageText?: string;
    onValidation?: React.Dispatch<
      React.SetStateAction<Record<string, boolean>>
    >;

    value?: string;
    defaultValue?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;

    // Character count
    showCharacterCount?: boolean;
    maxLength?: number;

    // Custom Placeholder
    customPlaceholder?: string;

    // Debounce (for search)
    debounceMs?: number;
    onDebouncedChange?: (value: string) => void;

    /** Icon component from Lucide or similar */
    icon?: React.ReactNode;
    iconPosition?: "left" | "right" | "none";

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



const Input: React.FC<InputProps> = ({
  // Label & Helper text
  label,
  helperText,
  errorMessage,
  // Customization
  containerClassName,
  labelClassName,
  helperClassName,

  // Validation & States
  required = false,
  loading = false,
  disabled = false,
  readOnly = false,

  // Character count
  showCharacterCount = false,
  maxLength,

  // Custom Placeholder
  customPlaceholder,

  // Input props
  type = "text",
  value,
  name,
  defaultValue,
  placeholder,
  onChange,

  // patternTest and messages
  patternTest,
  successMessageText,
  errorMessageText,
   onValidation,
  

  icon: Icon,
  iconPosition = "none",
  debounceMs = 300,
  onDebouncedChange,

  variant = "primary",
  width,
  animationPreset,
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
  const [characterCount, setCharacterCount] = React.useState(0);
  const [showPassword, setShowPassword] = React.useState(false);
  const [success, setSuccess] = React.useState<boolean | null>(null);
  const [error, setError] = React.useState<boolean | null>(null);
 
 

   const handleSearch = useMemo(
     () =>
       debounce((value: string) => {
         if (onDebouncedChange) onDebouncedChange(value);
       }, debounceMs),
     [debounceMs, onDebouncedChange]
   );
   // Handle value changes with debounce
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange && onChange(e);
      if (debounceMs) {
        handleSearch(e.target.value);
      }
      const {name, value} = e.target;
      if (patternTest){
      const valid = value  !== ""  ? patternTest?.test(value) : null;
      if (!valid){
        setError(true);
        setSuccess(false);
         onValidation && onValidation((prev) => ({ ...prev, [name]: false }));
      }else{
        setError(false);
        setSuccess(true);
        onValidation && onValidation((prev) => ({ ...prev, [name]: true }));
      }
    }
    
    }

  // Determine actual variant based on state
  const actualVariant = error && patternTest ? "error" : variant;
  // Get animation presets
  const animationPresets = createAnimationPresets(actualVariant);
  // Merge animation props
  const getMotionProps = (): MotionProps => {
    // if (!enableAnimations) return {};

    const preset: MotionProps = animationPreset
      ? animationPresets[animationPreset]
      : {};

    return {
      initial: initial || preset.initial,
      animate: animate || preset.animate,
      whileFocus: whileFocus || preset.whileFocus,
      whileHover: disabled ? undefined : whileHover || preset.whileHover,
      transition: transition ||
        preset.transition || { type: "spring", stiffness: 400, damping: 30 },
    };
  };
  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  React.useEffect(() => {
    if (value) {
      setCharacterCount(String(value).length);
    } else if (defaultValue) {
      setCharacterCount(String(defaultValue).length);
    } else {
      setCharacterCount(0);
    }
  }, [value, defaultValue]);

  const [isFocused, setIsFocused] = React.useState(false);
  const motionProps = getMotionProps();
  return (
    <div className={twMerge("flex flex-col gap-1", containerClassName)}>
      {/* Label */}
      {label && (
        <motion.label
          data-testid="input-label"
          htmlFor={props.id}
          className={twMerge(
            "block text-sm font-medium text-gray-300 mb-1",
            labelClassName
          )}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </motion.label>
      )}
      <div className="relative">
        {/* Custom Placeholder */}
        {customPlaceholder && (
          <div
            className={twMerge(
              "absolute left-3 top-1/2 bg-white rounded-3xl transform -translate-y-1/2 flex items-center z-10 text-gray-400 px-8 transition-all pointer-events-none",
              isFocused
                ? "-top-2 -translate-y-0 text-xs text-gray-500"
                : ""
            )}
          >
            {customPlaceholder}
          </div>
        )}
        {/* Left Icon */}
        {iconPosition === "left" && (
          <div className={`absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1 z-10 text-gray-400  ${isFocused ? 'mr-4' : ''}`}>
            {Icon}
          </div>
        )}
        <motion.input
          type={type === "password" && showPassword ? "text" : type}
          value={value}
          name={name}
          placeholder={placeholder}
          readOnly={readOnly}
          maxLength={maxLength}
          defaultValue={defaultValue}
          onChange={handleChange}
          disabled={disabled}
          className={twMerge(
            inputStyles({
              variant: actualVariant,
              width,
            })
          )}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
          {...motionProps}
        />
        {/* Right Icon */}
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
          {iconPosition === "right" && (
            <div className="text-gray-400">{Icon}</div>
          )}

          {/* Password Toggle */}
          {type === "password" && (
            <motion.button
              type="button"
              onClick={togglePasswordVisibility}
              className="p-1 rounded-full hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {showPassword ? (
                <EyeOff size={16} className="text-gray-400" />
              ) : (
                <Eye size={16} className="text-gray-400" />
              )}
            </motion.button>
          )}

          {/* Success Indicator */}
          {success && <Check size={16} className="text-green-500" />}

          {/* Error Indicator */}
          {error && <AlertCircle size={16} className="text-red-500" />}
        </div>
      </div>



      {/* Bottom Section - Helper Text, Error, Character Count */}
      <div className="flex justify-between items-start min-h-[20px]">
        {/* Left Side - Helper/Error Text */}
        <div className="flex-1">
          {/* Error Message */}
          {errorMessageText !== undefined && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-red-600 flex items-center gap-1"
              data-testid="error-message"
            >
              <AlertCircle size={14} />
              {errorMessageText}
            </motion.p>
          )}

          {/* Helper Text */}
          {successMessageText && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-green-500"
              id="success-message"
              data-testid="success-message"
            >
              {successMessageText}
            </motion.p>
          )}
        </div>
        {/* Right Side - Character Count */}
        {showCharacterCount && maxLength && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={twMerge(
              "text-xs",
              characterCount === maxLength
                ? "text-red-500"
                : characterCount > maxLength * 0.8
                ? "text-yellow-500"
                : "text-gray-400"
            )}
          >
            {characterCount}/{maxLength}
          </motion.span>
        )}
      </div>
    </div>
  );
};

export default Input;
