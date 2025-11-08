import { cva, VariantProps } from "class-variance-authority";
import classNames from "classnames";
import { ButtonHTMLAttributes, ReactNode } from "react";
import Link, { LinkProps } from "next/link";

const buttonStyle = cva(
  "flex items-center justify-center rounded-md text-[16px] font-normal gap-2 leading-6 cursor-pointer",
  {
    defaultVariants: {
      block: false,
      kinds: "primary",
      rounded: false,
      size: "md",
    },
    variants: {
      block: { true: "!w-full" },
      kinds: {
        normal: "border-none  hover:opacity-70 ",
        outline: "border-[#5C6C71] border text-text-primary hover:opacity-70",
        primary: "bg-primary hover:opacity-80 text-white",
        secondary:
          "border border-divider bg-white hover:text-white text-primary rounded-lg hover:bg-primary ease-in-out duration-200",
        warning: "bg-[#FF0000] hover:opacity-70 text-white ",
      },
      rounded: {
        true: "!rounded-full",
      },
      size: {
        auto: "h-auto",
        lg: "px-3.5 py-4",
        md: "px-4 py-2",
        sm: "px-2.5 py-1",
        wide: "px-6 py-4",
      },
    },
  }
);

type ButtonBaseProps = VariantProps<typeof buttonStyle> & {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  isLoading?: boolean;
  href?: string;
};

type ButtonProps = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
  };

type ButtonLinkProps = ButtonBaseProps &
  LinkProps & {
    to: string;
  };

export function Button(props: ButtonProps | ButtonLinkProps) {
  const {
    className,
    disabled,
    href,
    children,
    isLoading,
    block,
    kinds,
    rounded,
    size,
    ...rest
  } = props;
  const inner = children;

  const style = classNames(
    buttonStyle({ block, kinds, rounded, size }),
    {
      "!cursor-not-allowed bg-opacity-50 disabled:bg-gray-400":
        Boolean(disabled),
    },
    className
  );

  if (href) {
    return (
      <Link {...(rest as LinkProps)} className={style} href={href}>
        {inner}
      </Link>
    );
  }
  return (
    <button
      className={style}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {isLoading && (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-t-white" />
      )}
      {inner}
    </button>
  );
}
