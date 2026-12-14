import ProfileCard from "../components/ProfileCard";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cloud,
  Container,
  Workflow,
  Activity,
} from "lucide-react";

const focusAreas = [
  {
    icon: Cloud,
    title: "Cloud Computing",
    description: "AWS infrastructure and cloud deployment.",
  },
  {
    icon: Container,
    title: "Containerization",
    description: "Docker and containerized applications.",
  },
  {
    icon: Workflow,
    title: "CI/CD Automation",
    description: "Automated testing and deployment pipelines.",
  },
  {
    icon: Activity,
    title: "Monitoring",
    description: "Application health and incident response.",
  },
];

export default function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="about-section">
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.8 }}
      >
        <p className="section-command">
          uttam@devops:~$ cat about.json
        </p>

        <h2 className="section-heading">
          About <span>Me</span>
        </h2>

        <p className="section-subtitle">
          Turning complex infrastructure into reliable systems.
        </p>

        <ProfileCard />

        <div className="about-grid">
          <div className="about-terminal">
            <div className="terminal-header">
              <span className="terminal-dot red" />
              <span className="terminal-dot yellow" />
              <span className="terminal-dot green" />
              <span className="terminal-filename">
                about.json
              </span>
            </div>

            <div className="terminal-code">
              <p>{"{"}</p>

              <p>
                <span>"name":</span> "Uttam Kumar Behera",
              </p>

              <p>
                <span>"role":</span> "Aspiring DevOps Engineer",
              </p>

              <p>
                <span>"education":</span> "B.Sc. Computer Science",
              </p>

              <p>
                <span>"location":</span> "India",
              </p>

              <p>
                <span>"experience":</span> "Fresher",
              </p>

              <p>
                <span>"availability":</span> "Open to Work",
              </p>

              <p>
                <span>"passion":</span> "Infrastructure Automation"
              </p>

              <p>{"}"}</p>
            </div>
          </div>

          <div className="about-description">
            <h3>Hello, I'm Uttam!</h3>

            <p>
              I am a Computer Science graduate and aspiring
              DevOps Engineer passionate about cloud computing,
              infrastructure automation, and building reliable
              software delivery systems.
            </p>

            <p>
              Through hands-on projects such as SENTINEL,
              HELIOS, Container Guardian, and DeploySafe,
              I have gained practical experience in
              containerization, CI/CD pipelines, cloud
              deployment, and application monitoring.
            </p>

            <p>
              I am currently seeking an entry-level DevOps
              opportunity where I can contribute, learn,
              and grow as an engineer.
            </p>
          </div>
        </div>

        <div className="focus-grid">
          {focusAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <motion.article
                key={area.title}
                className="focus-card"
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : index * 0.12,
                }}
              >
                <Icon size={30} />
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
