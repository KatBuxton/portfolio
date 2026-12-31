import type {ReactNode} from "react";

interface ButtonLinkProps {
    href: string;
    children: ReactNode;
    icon?: ReactNode;
    className?: string;
}

/** An external link styled as a primary button (opens in a new tab). */
export const ButtonLink = ({href, children, icon, className = ""}: ButtonLinkProps) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-x-2 rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${className}`}
        >
            {icon}
            {children}
        </a>
    );
};
