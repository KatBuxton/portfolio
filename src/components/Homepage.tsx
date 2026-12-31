import {useState} from "react";
import {Header} from "./Header";
import {AboutSection} from "./AboutSection";
import {ProjectsSection} from "./ProjectsSection";
import {ContactSection} from "./ContactSection";
import {Footer} from "./Footer";
import {SITE_TITLE, usePageMeta} from "../usePageMeta";

export const Homepage = () => {
    usePageMeta(SITE_TITLE);
    const [aboutExpanded, setAboutExpanded] = useState(false);

    return(
        <div className="bg-white">
            <Header onAboutClick={() => setAboutExpanded(true)}/>
            <main className="isolate">
                <AboutSection
                    id="about"
                    expanded={aboutExpanded}
                    onToggle={() => setAboutExpanded((expanded) => !expanded)}
                />
                <ProjectsSection id="projects"/>
                <ContactSection id="contact"/>
                <Footer/>
            </main>
        </div>
    )
}