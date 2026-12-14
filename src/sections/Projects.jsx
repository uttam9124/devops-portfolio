import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  Activity,
  Cloud,
  Container,
  ShieldCheck,
  GitBranch,
  ArrowUpRight,
  ChevronDown,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import { projects } from "../data/projects";

const projectIcons = {
  activity: Activity,
  cloud: Cloud,
  container: Container,
  shield: ShieldCheck,
};

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion();
  const Icon = projectIcons[project.icon];

  return (
    <motion.article
      className="project-card"
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 40 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reducedMotion ? 0 : 0.7,
        delay: reducedMotion ? 0 : (index % 2) * 0.15,
      }}
    >
      <div className="project-top">
        <div className="project-icon">
          <Icon size={32} />
        </div>

        <span className="project-id">
          PROJECT_{project.id}
        </span>
      </div>

      <div className="project-category">
        {project.category}
      </div>

      <h3 className="project-name">
        {project.name}
      </h3>

      <h4 className="project-subtitle">
        {project.subtitle}
      </h4>

      <p className="project-description">
        {project.description}
      </p>

      <div className="project-architecture">

        <p className="architecture-label">
          SYSTEM ARCHITECTURE
        </p>

        <div className="architecture-flow">
          {project.architecture.map((stage, i) => (
            <div
              className="architecture-item"
              key={stage}
            >
              <div className="architecture-node">
                {stage}
              </div>

              {i < project.architecture.length - 1 && (
                <ArrowRight
                  size={14}
                  className="architecture-arrow"
                />
              )}
            </div>
          ))}
        </div>

        <div className="pipeline-track">
          <div className="pipeline-packet" />
        </div>
      </div>

      <div className="project-technologies">
        {project.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

      <button
        className="project-expand"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-controls={`features-${project.id}`}
      >
        {expanded ? "Hide Features" : "View Key Features"}

        <ChevronDown
          size={18}
          className={expanded ? "rotate-chevron" : ""}
        />
      </button>

      {expanded && (
        <motion.ul
          id={`features-${project.id}`}
          className="project-features"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {project.features.map((feature) => (
            <li key={feature}>
              <CheckCircle size={15} />
              <span>{feature}</span>
            </li>
          ))}
        </motion.ul>
      )}

      <div className="project-footer">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-github"
        >
          <GitBranch size={19} />
          View Source Code
          <ArrowUpRight size={15} />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects-section">

      <p className="section-command">
        uttam@devops:~$ ls -la projects/
      </p>

      <h2 className="section-heading">
        Featured <span>Projects</span>
      </h2>

      <p className="section-subtitle">
        Real-world DevOps challenges.
        Practical engineering solutions.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>

      <div className="projects-bottom">
        <a
          href="https://github.com/uttam9124"
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-button"
        >
          Explore All GitHub Repositories ↗
        </a>
      </div>

    </section>
  );
}
