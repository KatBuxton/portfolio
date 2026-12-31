export interface ProjectImage {
    src: string;
    srcSet?: string;
    width?: number;
    height?: number;
}

export interface Project {
    /** Used in the page URL: /project/<slug> */
    slug: string;
    title: string;
    /** Card text on the home page; falls back to short_description. */
    blurb?: string;
    short_description: string;
    long_description: string;
    my_role: string;
    duration: string;
    tools: string[];
    technologies: string[];
    libraries: string[];
    what_i_learned: string;
    features?: string;
    case_study?: string;
    repo?: string;
    webUrl?: string;
    image: ProjectImage;
}
