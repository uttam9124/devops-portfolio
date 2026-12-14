import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Terminal } from "lucide-react";

const trainingSkills = [
  "Linux",
  "AWS",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "CI/CD",
  "Terraform",
  "Monitoring",
];

export default function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="education" className="education-section">
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.7 }}
      >
        <p className="section-command">
          uttam@devops:~$ cat education.log
        </p>

        <h2 className="section-heading">
          Education &amp; <span>Training</span>
        </h2>

        <p className="section-subtitle">
          Building knowledge. Developing practical skills.
        </p>

        <div className="education-timeline">
          <article className="education-item">
            <div className="education-icon">
              <GraduationCap size={25} />
            </div>

            <div className="education-card">
              <div className="education-header">
                <span>ACADEMIC QUALIFICATION</span>
                <span className="education-status">
                  ✓ COMPLETED
                </span>
              </div>

              <h3>B.Sc. Computer Science</h3>
              <h4>MPC Autonomous College</h4>

              <p>Takhatpur, Baripada, Odisha</p>

              <div className="education-stats">
                <div>
                  <p>Graduation Year</p>
                  <strong>2025</strong>
                </div>

                <div>
                  <p>CGPA</p>
                  <strong>7.57</strong>
                </div>
              </div>
            </div>
          </article>

          <article className="education-item">
            <div className="education-icon">
              <Terminal size={25} />
            </div>

            <div className="education-card">
              <div className="education-header">
                <span>PROFESSIONAL TRAINING</span>

                <span className="education-status">
                  ● ONGOING
                </span>
              </div>

              <h3>DevOps Engineering</h3>
              <h4>Scaler Academy</h4>

              <p>
                Developing practical skills in cloud
                computing, infrastructure automation,
                containerization, CI/CD pipelines,
                and application monitoring.
              </p>

              <div className="education-tags">
                {trainingSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </motion.div>
    </section>
  );
}
