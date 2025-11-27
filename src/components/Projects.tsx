"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

// 🔹 Project data with GitHub + demo links
const projects = [
  {
    title: "Loofah Website",
    description:
      "A multi-page educational website explaining loofahs, how they work, and comparing different types. Designed with clean UI, responsive layout, and clear information flow.",
    tech: ["HTML", "CSS", "JavaScript"],
    gradient: "from-primary/20 to-accent/20",
    image: "/images/loofah.png", // put inside public/images
    github: "https://github.com/yourusername/loofah-website", // 🔹 GitHub link
    demo: "https://loofah-demo.vercel.app", // replace with your demo link
  },
  {
    title: "Smart Greenhouse System",
    description:
      "A concept and prototype exploring an intelligent greenhouse that optimizes water usage and environmental stability. Presented with visuals, explanation, and interactive UI elements.",
    tech: ["HTML", "CSS", "JavaScript"],
    gradient: "from-accent/20 to-primary/20",
    image: "/images/greenhouse.png",
    github: "https://github.com/yourusername/smart-greenhouse", // 🔹 GitHub link
    demo: "https://greenhouse-demo.vercel.app", // replace with your demo link
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-20 px-6 bg-muted/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Showcasing my work and technical capabilities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <div
                className={`p-1 rounded-2xl bg-gradient-to-br ${project.gradient} hover:scale-[1.02] transition-transform duration-300`}
              >
                <div className="glass-card p-8 rounded-xl h-full">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => window.open(project.github, "_blank")}
                    >
                      <Github className="w-4 h-4 mr-2" /> GitHub Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary hover:bg-primary/90"
                      onClick={() => window.open(project.demo, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;