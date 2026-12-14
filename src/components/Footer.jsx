import {
  Terminal,
  GitBranch,
  ExternalLink,
  Mail,
  ArrowUp,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <Terminal size={26} />
              <span>
                UTTAM<span className="footer-accent">_OS</span>
              </span>
            </a>

            <p>
              Building reliable systems through
              automation, cloud, and DevOps.
            </p>

            <div className="footer-status">
              <span className="status-dot" />
              OPEN TO WORK
            </div>
          </div>

          <div className="footer-navigation">
            <h3>QUICK ACCESS</h3>
            <a href="#home">Home</a>
            <a href="#about">About Me</a>
            <a href="#skills">Technical Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-social">
            <h3>CONNECT WITH ME</h3>

            <a
              href="https://github.com/uttam9124"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch size={18} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/uttam-kumar-behera-13426a428/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={18} />
              LinkedIn
            </a>

            <a href="mailto:uttamkumarbehera2004@gmail.com">
              <Mail size={18} />
              Email
            </a>
          </div>
        </div>

        <div className="footer-system">
          <span>● PORTFOLIO SYSTEM ACTIVE</span>
          <span>VERSION 1.0.0</span>
          <span>BUILT WITH REACT &amp; DEVOPS MINDSET</span>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Uttam Kumar Behera.
            All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            <ArrowUp size={18} />
            BACK TO TOP
          </a>
        </div>
      </div>
    </footer>
  );
}
