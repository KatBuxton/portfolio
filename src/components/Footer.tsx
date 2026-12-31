export const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-white">
            <div className="mx-auto max-w-7xl px-6 pb-12 lg:px-8">
                <div className="border-t border-gray-900/10 md:flex md:items-center md:justify-between ">
                <p className="text-center text-s leading-5 text-gray-500 mt-8">
                    "Debugging: Being the detective in a crime movie where you are also the murderer"
                </p>
                <p className="text-center text-s leading-5 text-gray-500 mt-8">
                    &copy; {year} Katerina Buxton
                </p>
                </div>
            </div>
        </footer>
    )
}
