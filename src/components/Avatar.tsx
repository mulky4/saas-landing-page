import { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export default function Avatar(props: HTMLAttributes<HTMLDivElement>) {
    const { className, children, ...otherProps } = props;
    return (
        <div
            className={twMerge(
                "size-20 rounded-full overflow-hidden border-4 border-transparent p-1 bg-neutral-900 flex items-center justify-center relative",
                className
            )}
            {...otherProps}
        >
            {children}
        </div>
    );
}