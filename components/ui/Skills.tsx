const skillGroups = [
  {
    title: "Development",
    skills: ["HTML/CSS", "JavaScript", "TypeScript", "React", "Git/GitHub", "Next.js", "MySQL", "Tailwind CSS", "Node.js",  "MongoDB", "YAML", "Drupal", "WordPress", "Shopify",],
  },
  {
    title: "Design",
    skills: ["Figma", "Adobe CS", "JustInMind", "Sketch", "User Research", "User Testing", "Concept Development", "Service Design", "Game Design", "3D Design"],
  },
  {
    title: "Have also worked with",
    skills: [ "GitHub Projects", "Jira", "Trello", "SEO", "Content Creation", "Marketing", "Technical Writing",  "Customer Service",],
  },
];

// One tilt per box, in the same order as the groups above
const tilts = ["-rotate-1", "rotate-1 lg:mt-9", "-rotate-1 lg:mt-2"];

export default function Skills() {
  return (
    <div className="Skills bg-lighter pt-25 lg:pt-37 pb-22 [clip-path:polygon(0_8%,100%_0,100%_100%,0_100%)] lg:[clip-path:polygon(0_14%,100%_0,100%_100%,0_100%)]">
      <div className="max-w-300 mx-auto px-8">
        <div className="text-center mb-12">
          <h2>What I work with</h2>
          <h3>Developing stuff and designing things.</h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {skillGroups.map((group, index) => (
          <div key={group.title} className={`bg-dark p-7 pb-8 ${tilts[index]}`}>
            <h2 className="mb-5">{group.title}</h2>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <p key={skill} className="tags bg-tags">
                  {skill}
                </p>
              ))}
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}
