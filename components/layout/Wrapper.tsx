import classNames from "classnames";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export const Wrapper = ({ children, className }: Props) => {
  return (
    <div
      className={classNames(
        "flex flex-1 flex-col gap-3 rounded-lg bg-white p-3 md:p-6",
        className
      )}
    >
      {children}
    </div>
  );
};
