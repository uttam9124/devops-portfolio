import { motion, useReducedMotion } from "framer-motion";
import {
  Download,
  FileText,
  GitBranch,
  ExternalLink,
  MapPin,
} from "lucide-react";

const base = import.meta.env.BASE_URL;
const resume = `${base}resume/Uttam_Kumar_Behera_Resume.pdf`;

export default function ProfileCard() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className="profile-card"
      initial={reducedMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reducedMotion ? 0 : 0.7 }}
    >
      <div className="profile-header">
        <span>IDENTITY SYSTEM // PROFILE_001</span>
        <span className="profile-online">● ONLINE</span>
      </div>

      <div className="profile-layout">
        <div className="profile-image-frame">
          <img
            src={`${base}images/profile.webp`}
            alt="Uttam Kumar Behera"
            loading="lazy"
          />

          <div className="profile-scan" />

          <span className="profile-corner top-left" />
          <span className="profile-corner top-right" />
          <span className="profile-corner bottom-left" />
          <span className="profile-corner bottom-right" />
        </div>

        <div className="profile-details">
          <p className="profile-label">
            SYSTEM IDENTITY // UTTAM_OS
          </p>

          <h3>Uttam Kumar Behera</h3>

          <h4>Aspiring DevOps Engineer</h4>

          <p className="profile-location">
            <MapPin size={16} />
            Marathahalli, Bangalore, Karnataka
          </p>

          <p>B.Sc. Computer Science | 2025</p>

          <p>DevOps Training | Scaler Academy</p>

          <div className="profile-availability">
            <span className="status-dot" />
            OPEN TO WORK
          </div>

          <div className="profile-actions">
            <a
              href={resume}
              download="Uttam_Kumar_Behera_Resume.pdf"
              className="profile-primary"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-secondary"
            >
              <FileText size={18} />
              View Resume
            </a>

            <a
              href="https://github.com/uttam9124"
              target="_blank"
              rel="noopener noreferrer"
              className="profile-secondary"
            >
              <GitBranch size={18} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/uttam-kumar-behera-13426a428/"
              target="_blank"
              rel="noopener noreferrer"
              className="profile-secondary"
            >
              <ExternalLink size={18} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
