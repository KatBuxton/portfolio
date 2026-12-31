import {useEffect} from "react";

export const SITE_URL = "https://katbuxton.netlify.app";
export const SITE_TITLE = "Kat Buxton – Front-end developer";

/**
 * Sets the document title, meta description, canonical link and og:url for the current page.
 * It updates the tags already in index.html instead of adding duplicates.
 */
export const usePageMeta = (title: string, description?: string) => {
    useEffect(() => {
        const pageUrl = `${SITE_URL}${window.location.pathname}`;
        const description_ = document.querySelector<HTMLMetaElement>('meta[name="description"]');
        const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
        const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        const previous = {
            title: document.title,
            description: description_?.content,
            ogUrl: ogUrl?.content,
            canonical: canonical?.href,
        };

        document.title = title;
        if (description_ && description) description_.content = description;
        if (ogUrl) ogUrl.content = pageUrl;
        if (canonical) canonical.href = pageUrl;

        return () => {
            if (description_ && previous.description !== undefined) description_.content = previous.description;
            if (ogUrl && previous.ogUrl !== undefined) ogUrl.content = previous.ogUrl;
            if (canonical && previous.canonical !== undefined) canonical.href = previous.canonical;
        };
    }, [title, description]);
};
