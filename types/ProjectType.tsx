export interface Project {
    id: string,
    slug: string,
    // Shown larger at the top of the project list
    featured?: boolean,
    img: string,
    title: string,
    tags: string[],
    summary: string,
    role?: string,
    team?: string,
    when?: string,
    builtWith?: string,
    desc: string,
    contribution?: string,
    // Text next to the first screenshots, in the same order
    details: { title?: string, text: string }[],
    screenshots: string[],
    // Text above the remaining screenshots, which are shown side by side
    gallery?: { title: string, text: string, captions: string[] },
    learned?: string,
    livelink?: string,
    githublink?: string,
    downloadlink?: string,
};
