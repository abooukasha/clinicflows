import { cva, VariantProps } from "class-variance-authority";
import classNames from "classnames";
import {
  DetailedHTMLProps,
  forwardRef,
  InputHTMLAttributes,
  ReactNode,
} from "react";

const inputStyles = cva(
  "w-full appearance-none placeholder:text-[#3B525E] placeholder:text-sm font-normal rounded-md border-[#F4F4F4] text-[#242426] px-3 !outline-none focus:border-primary focus:border",
  {
    defaultVariants: {
      error: false,
      intent: "normal",
      size: "auto",
    },
    variants: {
      error: {
        true: "!border-rose-500",
      },
      intent: {
        fill: "bg-white border-gray-200 py-2 border",
        normal:
          "border-gray-300 placeholder:text-gray-200 bg-transparent border",
      },
      size: {
        lg: "h-11 ",
        md: "h-9 ",
        sm: "h-7",
        auto: "h-auto",
      },
    },
  }
);

export type InputProps = Omit<VariantProps<typeof inputStyles>, "error"> & {
  label?: string;
  loading?: boolean;
  error?: string;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  addon?: ReactNode;
  inputStyle?: string;
  labelClass?: string;
} & Omit<
    DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
    "size"
  >;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      intent,
      size,
      rightIcon,
      addon,
      className,
      leftIcon,
      inputStyle,
      labelClass,
      ...rest
    },
    ref
  ) => {
    return (
      <label className={classNames("group block", className)}>
        {label && (
          <p
            className={classNames(
              "mb-0.5 block text-[10.04px] font-normal text-secondary-500 md:text-sm",
              labelClass
            )}
          >
            {label}
          </p>
        )}
        <div className="relative rounded-md">
          {leftIcon && (
            <div
              className={classNames(
                "pointer-events-none absolute inset-y-0 left-4 flex items-center justify-center text-current"
              )}
            >
              {leftIcon}
            </div>
          )}
          <input
            className={classNames(
              inputStyles({ error: !!error, intent, size }),
              {
                "pl-10": leftIcon,
                "pr-10": rightIcon,
              },
              inputStyle
            )}
            ref={ref}
            {...rest}
            // type={}
          />

          {rightIcon && (
            <div className="absolute inset-y-0 right-4 z-20 flex items-center justify-center">
              {rightIcon}
            </div>
          )}
        </div>

        {error && (
          <p className="mt-2 flex items-center gap-x-1 text-sm text-rose-500">
            {error}
          </p>
        )}
        {addon && (
          <div className="mt-2 h-0 overflow-hidden opacity-0 transition-all duration-100 group-focus-within:h-max group-focus-within:opacity-100">
            {addon}
          </div>
        )}
      </label>
    );
  }
);

Input.displayName = "Input";
