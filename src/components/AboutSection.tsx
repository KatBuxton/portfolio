import {ButtonLink} from "./UI/ButtonLink";
import aboutSrcSet from "../images/about.jpg?w=480;800;1200;1600;2000&format=jpg&quality=90&as=srcset";
import aboutSrc from "../images/about.jpg?w=800&format=jpg&quality=90";

interface AboutProps {
    id: string;
    /** Whether the longer "read more" text is shown. */
    expanded: boolean;
    onToggle: () => void;
}

export const AboutSection = ({id, expanded: isReadMoreVisible, onToggle: toggleReadMore}: AboutProps) => {

    return (
        <div id={id}
             className="relative isolate -z-10 overflow-hidden bg-linear-to-b from-indigo-100/20 pt-14">
            <div
                className="absolute inset-y-0 right-1/2 -z-10 -mr-96 w-[200%] origin-top-right skew-x-[-30deg] bg-white shadow-xl shadow-indigo-600/10 ring-1 ring-indigo-50 sm:-mr-80 lg:-mr-96"
                aria-hidden="true"
            />
            <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
                <div
                    className="mx-auto max-w-2xl lg:mx-0 lg:grid lg:max-w-none lg:grid-cols-2 lg:gap-x-16 lg:gap-y-6 xl:grid-cols-1 xl:grid-rows-1 xl:gap-x-8">
                    <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:col-span-2 xl:col-auto">
                        Hello,
                        <br/>
                        my name is Kat Buxton.
                    </h1>
                    <div className="mt-6 max-w-xl lg:mt-0 xl:col-end-1 xl:row-start-1">
                        <p className="text-lg leading-8 text-gray-600">
                            I am a <strong>front-end developer</strong> who builds with users and business goals in mind. My journey started in marketing and e-commerce, where I owned revenue streams of more than $10M and ran and evaluated 100+ A/B tests. That taught me to ask what each screen is meant to achieve, and whether it really works for the people using it.
                        </p>
                        <br/>
                        {isReadMoreVisible && (
                            <>
                                <p className="text-m leading-8 text-gray-600">
                                    In 2021, curiosity about how those screens are made led me into UX and front-end development: first the Google UX Design Certificate, then the Czechitas front-end academy. What got me started was a problem I wanted to solve: helping parents find baby-friendly places. Today I build software that hundreds of thousands of people rely on to apply for social benefits.
                                </p>
                                <br/>
                                <p className="text-m leading-8 text-gray-600">
                                    I care about accessibility and value both qualitative and quantitative research. I’m passionate about optimising everyday experiences, and I aim to build things that are easy for everyone to use.
                                </p>
                                <ButtonLink
                                    href="https://www.canva.com/design/DAF1jUc6tx4/wE8ohbwSQ8vKz15S5gZz2w/view?utm_content=DAF1jUc6tx4&utm_campaign=designshare&utm_medium=link&utm_source=editor"
                                    className="my-4">
                                    👀 Check my CV
                                </ButtonLink>
                            </>
                        )}
                        <button
                            type="button"
                            onClick={toggleReadMore}
                            aria-expanded={isReadMoreVisible}
                            className="block cursor-pointer text-indigo-600 hover:text-indigo-500"
                        >
                            {isReadMoreVisible ? "Read less" : "Read more"}
                        </button>
                    </div>
                    <img
                        src={aboutSrc}
                        srcSet={aboutSrcSet}
                        sizes="(min-width: 1280px) 600px, (min-width: 1024px) 460px, 100vw"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        alt="Portrait of Kat Buxton"
                        className="mt-10 aspect-6/5 w-full max-w-lg rounded-2xl object-cover sm:mt-16 lg:mt-0 lg:max-w-none xl:row-span-2 xl:row-end-2 xl:mt-36"
                    />
                </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-t from-white sm:h-32"/>
        </div>
    )
}
