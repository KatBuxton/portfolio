import {Link} from "react-router-dom";
import {Logo} from "./UI/Logo";
import {usePageMeta} from "../usePageMeta";

export const NotFoundPage = () => {
    usePageMeta("Page not found – Kat Buxton");

    return (
        <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-6 py-6 lg:px-8">
            <Logo />
            <main className="flex flex-1 flex-col items-start justify-center">
                <p className="text-base font-semibold text-indigo-600">404</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Page not found</h1>
                <p className="mt-4 text-lg text-gray-600">Sorry, I couldn't find the page you're looking for.</p>
                <Link to="/" className="mt-6 text-sm font-semibold text-indigo-600 hover:text-indigo-500">
                    Back to the homepage
                </Link>
            </main>
        </div>
    );
};
