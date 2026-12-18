import {useState} from "react";
import {Spinner} from "./spinner";
import type {ProjectImage as ProjectImageData} from "../../types";

interface ProjectImageProps {
    image: ProjectImageData;
    alt: string;
    sizes: string;
    className: string;
    /** Above-the-fold images load immediately; everything else is lazy. */
    priority?: boolean;
}

export const ProjectImage = ({image, alt, sizes, className, priority = false}: ProjectImageProps) => {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div className="relative w-full">
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gray-800">
                    <Spinner />
                </div>
            )}
            <img
                src={image.src}
                srcSet={image.srcSet}
                sizes={image.srcSet ? sizes : undefined}
                width={image.width}
                height={image.height}
                alt={alt}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                decoding="async"
                className={className}
                onLoad={() => setIsLoaded(true)}
            />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10"/>
        </div>
    );
};
