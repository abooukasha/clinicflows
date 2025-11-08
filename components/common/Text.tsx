import { DetailedHTMLProps, HTMLAttributes } from "react";
import classNames from "classnames";

type TitleProps = DetailedHTMLProps<
  HTMLAttributes<HTMLHeadingElement>,
  HTMLHeadingElement
>;
type BodyTextProps = DetailedHTMLProps<
  HTMLAttributes<HTMLParagraphElement>,
  HTMLParagraphElement
>;

export function Title({ className, ...rest }: TitleProps) {
  return (
    <h2
      className={classNames(
        "text-lg font-bold text-primary sm:text-2xl", // Base styles
        className // Custom classes can override
      )}
      {...rest}
    />
  );
}

export function BodyText({ className, ...rest }: BodyTextProps) {
  return (
    <p className={classNames("text-base font-normal", className)} {...rest} />
  );
}

export function MediumText({ className, ...rest }: BodyTextProps) {
  return (
    <p className={classNames("text-base font-medium", className)} {...rest} />
  );
}

export function Topic({ className, ...rest }: TitleProps) {
  return (
    <h2
      className={classNames("font-semibold text-black", className)}
      {...rest}
    />
  );
}
