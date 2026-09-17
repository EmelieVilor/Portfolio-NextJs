export default function Skills() {
  return (
    <div
      className="Skills bg-lighter pt-25 lg:pt-45 pb-10 flex flex-col gap-10 [clip-path:polygon(0_8%,100%_0,100%_100%,0_100%)] lg:[clip-path:polygon(0_20%,100%_0,100%_100%,0_100%)]"
    >
      <div className="flex flex-col lg:flex-row p-10 gap-15 justify-center items-center lg:w-300 lg:mx-auto">
        <div className="TechSkills w-full mx-auto">
          <h2 className="text-center">Tech Skills</h2>
          <div className="Lines flex flex-col gap-2 w-full md:w-150 mx-auto">
            <h3 className="mt-3">HTML / CSS</h3>
            <div className="line bg-dark h-2.5">
              <div className="progress bg-accent h-2.5 w-[95%] skills"></div>
            </div>
            <h3 className="mt-3">JavaScript, TypeScript</h3>
            <div className="line bg-dark h-2.5">
              <div className="progress bg-accent h-2.5 w-[89%] skills"></div>
            </div>
            <h3 className="mt-3">React</h3>
            <div className="line bg-dark h-2.5">
              <div className="progress bg-accent h-2.5 w-[83%] skills"></div>
            </div>
            <h3 className="mt-3">NextJs</h3>
            <div className="line bg-dark h-2.5">
              <div className="progress bg-accent h-2.5 w-[75%] skills"></div>
            </div>
            <h3 className="mt-3">Figma, Adobe CS</h3>
            <div className="line bg-dark h-2.5">
              <div className="progress bg-accent h-2.5 w-[92%] skills"></div>
            </div>
          </div>
        </div>
        <div className="KnowledgeAreas w-full mx-auto">
          <h2 className="text-center">Knowledge Areas</h2>
          <div className="Lines flex flex-col gap-2 w-full md:w-150 mx-auto">
            <h3 className="mt-3">Web Development</h3>
            <div className="line bg-dark h-2.5 w-full">
              <div className="progress bg-accent h-2.5 w-[95%] skills"></div>
            </div>
            <h3 className="mt-3">App Development</h3>
            <div className="line bg-dark h-2.5">
              <div className="progress bg-accent h-2.5 w-[65%] skills"></div>
            </div>
            <h3 className="mt-3">UX/UI Design</h3>
            <div className="line bg-dark h-2.5">
              <div className="progress bg-accent h-2.5 w-[98%] skills"></div>
            </div>
            <h3 className="mt-3"> User Research</h3>
            <div className="line bg-dark h-2.5">
              <div className="progress bg-accent h-2.5 w-[90%] skills"></div>
            </div>
            <h3 className="mt-3"> Concept Development</h3>
            <div className="line bg-dark h-2.5">
              <div className="progress bg-accent h-2.5 w-[99%] skills"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center w-full">
        <h2 className="mb-3 mt-5">Additional Areas</h2>
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap gap-3 justify-center max-w-3xl">
            <p className="tags bg-tags">
            Tailwind CSS
          </p>
          <p className="tags bg-tags">
            NodeJs
          </p>
          <p className="tags bg-tags">
            MySQL
          </p>
          <p className="tags bg-tags">
            MongoDB
          </p>
          <p className="tags bg-tags">
            Jira
          </p>
          <p className="tags bg-tags">
            Github Projects
          </p>
          <p className="tags bg-tags">
            YAML
          </p>
          <p className="tags bg-tags">
            Drupal
          </p>
          <p className="tags bg-tags">
            Wordpress
          </p>
          <p className="tags bg-tags">
            Shopify
          </p>
          <p className="tags bg-tags">
            Service Design
          </p>
          <p className="tags bg-tags">
            Game Design
          </p>
          <p className="tags bg-tags">
            Technical Writing
          </p>
          <p className="tags bg-tags">
            Customer Service
          </p>
          </div>
        </div>
      </div>
    </div>
  );
}
