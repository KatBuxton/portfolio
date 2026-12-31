/// <reference types="vite/client" />

// vite-imagetools: responsive image imports, e.g. `./images/a.jpg?w=480;800&format=webp&as=srcset`
declare module '*&as=srcset' {
  const srcSet: string
  export default srcSet
}
declare module '*&format=webp' {
  const src: string
  export default src
}
declare module '*&format=jpg&quality=90' {
  const src: string
  export default src
}
