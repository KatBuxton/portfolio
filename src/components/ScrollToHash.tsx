import {useEffect} from "react";
import {useLocation} from "react-router-dom";

/** Scrolls to the element named in the URL hash (e.g. /#projects) after navigation. */
export const ScrollToHash = () => {
    const {pathname, hash} = useLocation();

    useEffect(() => {
        if (!hash) return;
        // Wait a frame so the target section has rendered after a route change.
        const frame = requestAnimationFrame(() => {
            document.querySelector(hash)?.scrollIntoView({behavior: "smooth", block: "start"});
        });
        return () => cancelAnimationFrame(frame);
    }, [pathname, hash]);

    return null;
};
