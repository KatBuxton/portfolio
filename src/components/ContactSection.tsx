import {ContactLinks} from "./UI/ContactLinks";

interface ContactProps {
    id: string;
}

export const ContactSection = ({id}: ContactProps) => {
    return (
        <div
            id={id}
            className="mx-auto mt-4 py-16 max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl text-center font-bold tracking-tight sm:text-4xl text-gray-900">
                Get in touch 🍻
            </h2>
            <div className="mt-8">
                <ContactLinks/>
            </div>
        </div>
    )
}
