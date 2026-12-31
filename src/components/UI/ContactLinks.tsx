import {FaGithub, FaLinkedin} from "react-icons/fa";

// Decoded at runtime so the address isn't sitting in the built files as plain text
// (simple scrapers that grep the JavaScript won't find it). Not real security.
const email = atob("YnV4dG9uLmthdGVyaW5hQGdtYWlsLmNvbQ==");

interface ContactLinksProps {
    /** "dark" is for dark backgrounds (project pages). */
    tone?: "light" | "dark";
    /** Smaller icons and spacing, for footers. */
    compact?: boolean;
}

export const ContactLinks = ({tone = "light", compact = false}: ContactLinksProps) => {
    const dark = tone === "dark";
    const emailColor = dark ? "text-indigo-300 hover:text-indigo-200" : "text-indigo-600 hover:text-indigo-500";
    const iconColor = dark ? "text-gray-300 hover:text-white" : "text-gray-900 hover:text-indigo-600";
    const iconSize = compact ? "h-8 w-8" : "h-12 w-12";

    return (
        <div className="flex flex-col items-center leading-8">
            <a className={`font-semibold ${compact ? "text-lg" : "text-xl"} ${emailColor}`}
               href={`mailto:${email}`}>
                {email}
            </a>
            <div className={`flex gap-4 ${compact ? "mt-3" : "mt-6"}`}>
                <a href="https://www.linkedin.com/in/katerinabuxton/" target="_blank" rel="noopener noreferrer"
                   aria-label="LinkedIn profile" className={iconColor}>
                    <FaLinkedin className={iconSize} aria-hidden="true"/>
                </a>
                <a href="https://github.com/KatBuxton" target="_blank" rel="noopener noreferrer"
                   aria-label="GitHub profile" className={iconColor}>
                    <FaGithub className={iconSize} aria-hidden="true"/>
                </a>
            </div>
        </div>
    );
};
