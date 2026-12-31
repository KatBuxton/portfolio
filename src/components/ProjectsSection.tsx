import projects from "../projects";
import {Link} from "react-router-dom";
import {ProjectImage} from "./UI/ProjectImage";
import {GradientBackdrop} from "./UI/GradientBackdrop";

interface ProjectsProps {
    id: string;
}

export const ProjectsSection = ({id}: ProjectsProps) => {
    return (
        <div id={id}
            className="mx-auto mt-4 max-w-7xl sm:px-6 lg:px-8">
            <div
                className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Projects</h2>
                        <p className="mt-2 text-lg leading-8 text-gray-300">
                            An overview of projects I worked on, what technologies were used and what I've learned while
                            working on them. </p>
                    </div>
                    <div
                        className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                        {projects.map((project) => (
                            <article
                                key={project.slug}
                                className="flex flex-col items-start">
                                <Link to={`/project/${project.slug}`}>
                                <ProjectImage
                                    image={project.image}
                                    alt={`${project.title} preview`}
                                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 600px, 100vw"
                                    className="aspect-16/9 w-full rounded-2xl bg-gray-900 object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
                                />
                                <div className="max-w-xl">
                                    <div className="flex flex-col group relative justify-between">
                                        <h3 className="mt-3 text-lg font-semibold leading-6 text-white group-hover:text-gray-600">
                                                <span className="absolute inset-0"/>
                                                {project.title}
                                        </h3>
                                        <p className="mt-5 line-clamp-6 text-sm leading-6 text-gray-300">{project.blurb ?? project.short_description}</p>
                                    </div>
                                </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
                <GradientBackdrop/>
            </div>
        </div>
    )
}