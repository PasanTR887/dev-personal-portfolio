import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
  title: "FarmLink — Agricultural Marketplace Platform",
  description:
    "A full-stack agricultural marketplace that connects farmers directly with buyers, helping reduce middlemen and improve market accessibility. Features include product listings, order management, admin approval, and an AI-assisted Price Assistant.",
  image: "/projects/project6.jpeg",
  tags: ["MongoDB", "Express.js", "React.js", "Node.js", "AI Integration"],
  link: "YOUR_FARMLINK_DEMO_LINK",
  github: "https://github.com/amaliedirisinghe/FarmLink.git",
  },
  {
    title: "Task Management Application",
    description:
      "A full-stack task management application built to organize tasks and workflows through a responsive frontend, backend API, and database.",
    image: "/projects/project1.png",
    tags: ["Angular","Laravel","PHP","MySQL"],
    link: "https://drive.google.com/drive/folders/1n384OAnjMgWwkmaOgoUFAVpkBI5qsWOG?usp=sharing",
    github: "https://github.com/PasanTR887/task-management-system.git",
  },
  {
    title: "Power BI Sales Analytics Dashboard",
    description:
      "An interactive sales analytics dashboard that transforms raw data into meaningful insights through KPIs, trends, regional analysis, and product performance.",
    image: "/projects/project2.png",
    tags: ["Power BI", "DAX", "Power Query", "Data Analysis"],
    link: "https://drive.google.com/drive/folders/1kvKMpkdPvcJ4vQJbl2e3KyYimYPUn-Mx?usp=sharing",
  },
  {
    title: "Crushify — Dating & Matchmaking Platform",
    description:
      "A web-based matchmaking platform featuring user profiles, matching, messaging, notifications, and database-driven interactions.",
    image: "/projects/project5.png",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    link: "https://drive.google.com/drive/folders/1fi-PCocgrP3jKRrrPxcdt_d7cX6LbwbF?usp=sharing",
    github: "https://github.com/PasanTR887/Crushify.git",
  },
  {
    title: "FEETsy.com — Online Shoe Store",
    description:
      "A responsive e-commerce interface designed for an online shoe store, focusing on product presentation, navigation, and a clean shopping experience.",
    image: "/projects/project4.png",
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    link: "https://drive.google.com/drive/folders/1hxjrcHrNp7wrTin9WB_TCwXdtdhMcBXC?usp=sharing",
    github: "https://github.com/PasanTR887/FEETsy.com.git",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/*Bg glows*/}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/*Section header*/}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Featured Work</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Project that
            <span className="font-serif italic font-normal text-white">
              {" `"}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div
                  className="absolute inset-0
                    bg-gradient-to-t from-card via-card/50
                    to-transparent opacity-60"
                />
                {/*Overlay Links*/}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
    