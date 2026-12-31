import type {Project} from "./types";
import jendaSrcSet from "./images/jenda.jpg?w=480;800;1200;1600&format=webp&as=srcset";
import jendaSrc from "./images/jenda.jpg?w=800&format=webp";
import wakeOnLanSrcSet from "./images/wake-on-lan.jpg?w=480;800;1200;1600&format=webp&as=srcset";
import wakeOnLanSrc from "./images/wake-on-lan.jpg?w=800&format=webp";
import jwtExplorerSrcSet from "./images/jwt-explorer.jpg?w=480;800;1200;1600&format=webp&as=srcset";
import jwtExplorerSrc from "./images/jwt-explorer.jpg?w=800&format=webp";
import mealPlanSrcSet from "./images/meal-plan.jpg?w=480;800;1200;1600&format=webp&as=srcset";
import mealPlanSrc from "./images/meal-plan.jpg?w=800&format=webp";
import babyFriendlySrcSet from "./images/baby-friendly.png?w=480;800;960&format=webp&as=srcset";
import babyFriendlySrc from "./images/baby-friendly.png?w=800&format=webp";
import naturalCosmeticsSrcSet from "./images/natural-cosmetics.jpg?w=480;800;1200;1600&format=webp&as=srcset";
import naturalCosmeticsSrc from "./images/natural-cosmetics.jpg?w=800&format=webp";

// Local screenshots are 16:9 and generated in several widths at build time.
const localImage = (src: string, srcSet: string) => ({src, srcSet, width: 800, height: 450});

const projects: Project[] = [
  {
    slug: "jenda",
    title: "Jenda @OKsystem",
    blurb: "Lets citizens apply for social benefits from home. Used by hundreds of thousands of people.",
    short_description: "Online social-benefit applications for the Czech Ministry of Labour and Social Affairs.",
    long_description: "Jenda is used by hundreds of thousands of citizens to apply for social benefits. The goal is to let people apply from home and save them time and effort. I built the complex multi-step application flows, where long and detailed forms have to stay manageable for the person filling them in.",
    my_role: "Front-end development",
    duration: "2023",
    tools: ["IntelliJ IDEA", "Bitbucket", "Figma"],
    technologies: ["React.js", "TypeScript", "JavaScript", "CSS"],
    libraries: ["Tailwind CSS", "React Hook Form", "Yup"],
    what_i_learned: "Building for this many people, together with analysts, UX designers and engineers, showed me how much detail sits behind a simple-looking step. I also learned to work with shared components and handle complex forms with React Hook Form.",
    features: "Benefits application forms, Data handling, Form validation",
    image: localImage(jendaSrc, jendaSrcSet),
    webUrl: "https://jenda.mpsv.cz/",
  },
  {
    slug: "baby-friendly",
    title: "Baby-friendly.cz",
    blurb: "Helps parents find baby-friendly places in Prague and the Czech Republic. I took it from an idea to a live product within months of writing my first line of code.",
    short_description: "Helping parents find baby-friendly places in Prague and the Czech Republic.",
    long_description: "Parents need to know which places will work for a visit with a baby. Baby-friendly.cz lets them search a map, filter by type of place and check the baby facilities on offer. I designed it in Figma and built it in React as my final project at Czechitas Digital Academy, aiming for a working, scalable product that could be monetised. Alongside the site, I shared tips for parents on Instagram. The account grew to 1,650 followers within a few months, entirely organically, which showed there was a real need.",
    my_role: "UX design and front-end development",
    duration: "March 2022 - June 2022",
    tools: ["VS Code", "Github", "Figma", "Netlify"],
    technologies: ["React.js", "JavaScript", "CSS"],
    libraries: ["React Map GL"],
    what_i_learned: "I learned the importance of using a good quality roadmap to track progress and plan next steps. I also gained insights into the value of user feedback and addressing personal biases in design. Working with mentors and tutors from Czechitas taught me to ask good questions and take inspiration from talented people.",
    case_study: "https://www.canva.com/design/DAFDZTDKWKM/m9AnoXdW4gfAEw-pdGOidA/view?utm_content=DAFDZTDKWKM&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink",
    repo: "https://github.com/KatBuxton/Babyfriendly",
    image: localImage(babyFriendlySrc, babyFriendlySrcSet),
    webUrl: "https://www.baby-friendly.cz"
  },
  {
    slug: "wake-on-lan",
    title: "Wake on LAN @OKsystem",
    blurb: "An internal tool that lets people at OKsystem wake their computers remotely.",
    short_description: "Waking up your work computer without being next to it.",
    long_description: "Wake on LAN is an internal tool for people who need to reach a computer that is switched off. A logged-in user can save and manage their computers and send a magic packet to wake one up remotely. I designed it in Figma and built it in React, as my first project as a front-end developer at OKsystem.",
    my_role: "UX design and front-end development",
    duration: "February 2023 - April 2023",
    tools: ["IntelliJ IDEA", "Bitbucket", "Figma"],
    technologies: ["React.js", "TypeScript", "JavaScript", "CSS"],
    libraries: ["Tailwind CSS", "Zustand", "Day.js", "Yup", "Formik", "React Hook Form", "React Helmet"],
    what_i_learned: "I learned a lot while working on this project, including using Tailwind, Zustand, and many other libraries. I also faced the challenge of working with backend API calls and managing state with Zustand.",
    features: "Remote computer wake-up",
    image: localImage(wakeOnLanSrc, wakeOnLanSrcSet),
  },
  {
    slug: "jwt-explorer",
    title: "JWT explorer @OKsystem",
    blurb: "An internal tool that makes it easier to get into testing and development environments.",
    short_description: "Easier access to testing and development environments.",
    long_description: "People working with testing and development environments need tokens to get in. JWT explorer generates and decodes JSON Web Tokens (JWTs) to make that access simpler. It started as a small tool, and its scope grew to include user filtering. I designed it in Figma and built it in React.",
    my_role: "UX design and front-end development",
    duration: "August 2023 - September 2023",
    tools: ["IntelliJ IDEA", "Bitbucket", "Figma"],
    technologies: ["React.js", "TypeScript", "JavaScript", "CSS"],
    libraries: ["Tailwind CSS", "React Hook Form", "Radix", "Toastify"],
    what_i_learned: "The challenge of this project was its changing scope, which taught me flexibility and adaptability. I also had the opportunity to practice using React Hook Form and creating complex user-filtering components.",
    features: "JWT generation and decoding, User filtering",
    image: localImage(jwtExplorerSrc, jwtExplorerSrcSet),
  },
  {
    slug: "natural-cosmetics",
    title: "Natural cosmetics shop",
    blurb: "An e-shop that gives my sister Sabina a place to sell her handmade natural cosmetics.",
    short_description: "Helping a small handmade cosmetics business sell online.",
    long_description: "My sister Sabina makes natural cosmetics by hand and needed a simple way to show and sell them. I designed the catalogue in Figma and built it in React. Customers can browse by category, add products to a cart and place an order, on any screen size. The next step towards first customers would be SEO, implementing a payment gateway and social media marketing.",
    my_role: "UX design and front-end development",
    duration: "November 2022 - December 2022",
    tools: ["VS Code", "Github", "Figma", "Netlify"],
    technologies: ["React.js", "JavaScript", "CSS"],
    libraries: ["Email.js", "Context"],
    what_i_learned: "I worked on this project mostly independently, which taught me to use online resources effectively and find alternative solutions. It was also my first project using Context for state management.",
    features: "Filtering by product category, Add to cart, Place an order",
    repo: "https://github.com/KatBuxton/prirodni-kosmetika",
    image: localImage(naturalCosmeticsSrc, naturalCosmeticsSrcSet),
    webUrl: "https://sabinky-obchod.netlify.app/"
  },

  {
    slug: "meal-plan",
    title: "Standardised meal plan",
    blurb: "Plans meals and the shopping for them, to save money and time in the kitchen. My household uses it every day.",
    short_description: "Less money and time spent on everyday meals.",
    long_description: "Deciding what to cook and shop for takes time and money. This app is built around a standardised meal system: nutritious, easy meals with small variations depending on which ingredients are available, plus the shopping list to go with them. I designed it in Figma and built it in React.",
    my_role: "UX design and front-end development",
    duration: "April 2023 - May 2023",
    tools: ["IntelliJ IDEA", "Github", "Figma"],
    technologies: ["React.js", "TypeScript", "JavaScript", "CSS"],
    libraries: ["Tailwind CSS"],
    what_i_learned: "I learned the importance of image optimisation and using responsive images for performance and accessibility. This project also allowed me to apply my knowledge of front-end development to solve real-life challenges. Although still in progress, this app is already used in our household every day, saving us some valuable time and mental capacity.",
    features: "Recipe display, Meal planning, Ingredient shopping list",
    repo:"https://github.com/KatBuxton/standardised-meal-plan",
    image: localImage(mealPlanSrc, mealPlanSrcSet),
    webUrl: "https://standardised-meal-plan.netlify.app/",
  },

];

export default projects;
