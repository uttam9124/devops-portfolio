import { motion, useReducedMotion } from "framer-motion";

import {
  Terminal,
  Cloud,
  Container,
  Network,
  Workflow,
  Layers,
  Settings,
  GitBranch,
  Code,
  Activity,
  BarChart3,
  SquareTerminal,
  CheckCircle,
  Rocket,
  Package,
} from "lucide-react";

const skills = [
  { name: "Linux", icon: Terminal, category: "Operating System" },
  { name: "AWS", icon: Cloud, category: "Cloud Computing" },
  { name: "Docker", icon: Container, category: "Containerization" },
  { name: "Kubernetes", icon: Network, category: "Orchestration" },
  { name: "Jenkins", icon: Workflow, category: "CI/CD" },
  { name: "Terraform", icon: Layers, category: "Infrastructure as Code" },
  { name: "Ansible", icon: Settings, category: "Configuration Management" },
  { name: "Git & GitHub", icon: GitBranch, category: "Version Control" },
  { name: "Python", icon: Code, category: "Automation" },
  { name: "Prometheus", icon: Activity, category: "Monitoring" },
  { name: "Grafana", icon: BarChart3, category: "Visualization" },
  { name: "Bash", icon: SquareTerminal, category: "Shell Scripting" },
];

const pipeline = [
  { name: "CODE", icon: GitBranch, tool: "GitHub" },
  { name: "BUILD", icon: Package, tool: "Docker" },
  { name: "TEST", icon: CheckCircle, tool: "Automated Tests" },
  { name: "DEPLOY", icon: Rocket, tool: "AWS" },
  { name: "MONITOR", icon: Activity, tool: "Prometheus" },
];

export default function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="skills" className="skills-section">

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.8 }}
      >
        <p className="section-command">
          uttam@devops:~$ ls skills/
        </p>

        <h2 className="section-heading">
          Technical <span>Arsenal</span>
        </h2>

        <p className="section-subtitle">
          Technologies I use and continue to explore through
          hands-on DevOps projects and labs.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.article
                key={skill.name}
                className="skill-card"
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : (index % 4) * 0.1,
                }}
                whileHover={
                  reducedMotion ? undefined : { y: -6 }
                }
              >
                <div className="skill-icon">
                  <Icon size={34} />
                </div>

                <h3>{skill.name}</h3>
                <p>{skill.category}</p>

                <div className="skill-indicator" />
              </motion.article>
            );
          })}
        </div>

        <div className="pipeline-container">

          <p className="section-command">
            uttam@devops:~$ ./pipeline.sh
          </p>

          <h3 className="pipeline-heading">
            CI/CD <span>Pipeline</span>
          </h3>

          <p className="section-subtitle">
            An automated software delivery workflow.
          </p>

          <div className="pipeline-grid">
            {pipeline.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <motion.div
                  key={stage.name}
                  className="pipeline-stage"
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, scale: 0.9 }
                  }
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.5,
                    delay: reducedMotion ? 0 : index * 0.2,
                  }}
                >
                  <div className="pipeline-step">
                    STAGE 0{index + 1}
                  </div>

                  <Icon size={32} />

                  <h4>{stage.name}</h4>

                  <p>{stage.tool}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="pipeline-track">
            <div className="pipeline-packet" />
          </div>

          <div className="pipeline-status">
            <span className="status-dot" />
            AUTOMATED DELIVERY WORKFLOW
          </div>

        </div>
      </motion.div>
    </section>
  );
}
