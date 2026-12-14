import { motion, useReducedMotion } from "framer-motion";
import { lazy, Suspense } from "react";

const Globe = lazy(() => import("../components/Globe"));

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid" />

      <motion.div
        className="hero-content"
        initial={reducedMotion ? false : { opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: reducedMotion ? 0 : 1.2 }}
      >
        <div className="system-status">
          <span className="status-dot" />
          SYSTEM ONLINE
        </div>

        <p className="hero-command">
          uttam@devops:~$ whoami
        </p>

        <h1 className="hero-name">
          UTTAM KUMAR
          <span>BEHERA</span>
        </h1>

        <h2 className="hero-role">
          Aspiring DevOps Engineer
        </h2>

        <p className="hero-description">
          Building reliable infrastructure, automating
          deployments, and monitoring cloud-native
          applications.
        </p>

        <div className="hero-tags">
          <span>LINUX</span>
          <span>AWS</span>
          <span>DOCKER</span>
          <span>CI/CD</span>
        </div>

        <div className="hero-actions">
          <a
            className="primary-button"
            href="https://github.com/uttam9124"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore GitHub ↗
          </a>

          <a
            className="secondary-button"
            href="mailto:uttamkumarbehera2004@gmail.com"
          >
            Contact Me
          </a>
        </div>

        <div className="hero-terminal">
          <p>$ build --automate --deploy --monitor</p>
          <p className="terminal-success">
            ✓ Ready to build reliable systems.
          </p>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 1.5 }}
      >
        <Suspense
          fallback={
            <div className="globe-loading" role="status">
              <div className="globe-loading-ring" />
              <p>INITIALIZING 3D INFRASTRUCTURE...</p>
            </div>
          }
        >
          <Globe />
        </Suspense>
      </motion.div>
    </section>
  );
}
