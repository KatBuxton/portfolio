import { useParams, Link, Navigate } from 'react-router-dom';
import projects from "../projects";
import {CursorArrowRaysIcon} from "@heroicons/react/20/solid";
import {AiFillGithub} from "react-icons/ai"
import {useEffect} from "react";
import {Logo} from "./UI/Logo";
import {ProjectImage} from "./UI/ProjectImage";
import {ButtonLink} from "./UI/ButtonLink";
import {GradientBackdrop} from "./UI/GradientBackdrop";
import {Tag} from "./UI/Tag";
import {NotFoundPage} from "./NotFoundPage";
import {ContactLinks} from "./UI/ContactLinks";
import {usePageMeta} from "../usePageMeta";

const ProjectDetailPage = () => {
    const { slug } = useParams();

    useEffect(() => {
        window.scrollTo(0,0);
    },[slug]);

    const project = projects.find((p) => p.slug === slug);

    usePageMeta(project ? `${project.title} – Kat Buxton` : "Page not found – Kat Buxton", project?.short_description);

    // Old links used the project's position in the list, e.g. /project/3.
    const legacyProject = slug && /^\d+$/.test(slug) ? projects[parseInt(slug, 10) - 1] : undefined;
    if (legacyProject) {
        return <Navigate to={`/project/${legacyProject.slug}`} replace />;
    }

    if (!project) {
        return <NotFoundPage />;
    }

    const renderLabels = (items: string[]) => {
        return (
            <div className="mt-4 max-w-xl">
                <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                        <Tag key={item} label={item}/>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="bg-gray-900 relative isolate">
            {/* Same wrapper as the main page header, so the logo sits in the same spot. */}
            <div className="mx-auto flex max-w-7xl items-center p-6 lg:px-8">
                <Logo />
            </div>
            <div className="mx-auto max-w-3xl mt-2 px-6 pb-16 text-base leading-7 text-gray-300 lg:px-8">
                <p className="text-base font-semibold leading-7 text-indigo-600">{project.duration} · {project.my_role}</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-200 sm:text-4xl">{project.title}</h1>
                <p className="mt-6 text-xl leading-8">
                    {project.short_description}
                </p>
                <p className="mt-4">
                    {project.long_description}
                </p>
                <figure className="mt-8">
                    <ProjectImage
                        image={project.image}
                        alt={`${project.title} preview`}
                        sizes="(min-width: 768px) 768px, 100vw"
                        priority
                        className="aspect-video rounded-xl bg-gray-50 object-cover"
                    />
                </figure>
                <div className="mt-10 max-w-2xl">
                    <strong className="font-bold text-2xl tracking-tight text-gray-200">Tools, technologies,
                        libraries </strong>
                    {renderLabels(project.tools)}
                    {renderLabels(project.technologies)}
                    {renderLabels(project.libraries)}
                <h2 className="mt-8 text-2xl font-bold tracking-tight text-gray-200">What I learned</h2>
                    <p className="mt-6">
                        {project.what_i_learned}
                    </p>

                </div>
                <div className="mt-4 flex gap-x-4">
                    {project.webUrl && (
                        <ButtonLink
                            href={project.webUrl}
                            icon={<CursorArrowRaysIcon className="-ml-0.5 h-5 w-5" aria-hidden="true" />}
                        >
                            View Website
                        </ButtonLink>
                    )}
                    {project.repo && (
                        <ButtonLink
                            href={project.repo}
                            icon={<AiFillGithub className="-ml-0.5 h-5 w-5" aria-hidden="true" />}
                        >
                            Repository
                        </ButtonLink>
                    )}
                </div>
                <Link to="/#projects" className="mt-6 inline-block hover:text-indigo-500 focus-visible:text-indigo-500">
                    Back to all projects
                </Link>
                <GradientBackdrop/>
            </div>
            <footer className="mx-auto max-w-7xl border-t border-white/10 px-6 py-10 lg:px-8">
                <ContactLinks tone="dark" compact/>
            </footer>
        </div>
    );
};

export default ProjectDetailPage;
