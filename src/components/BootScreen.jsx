import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const bootLogs = [
  "Initializing DevOps environment...",
  "Loading Linux kernel modules...",
  "Initializing Docker engine interface...",
  "Loading Kubernetes configuration...",
  "Establishing cloud infrastructure interface...",
  "Initializing CI/CD pipeline modules...",
  "Loading monitoring systems...",
  "Loading portfolio project modules...",
  "Verifying system configuration...",
  "Portfolio interface ready.",
];

export default function BootScreen({ onComplete }) {
  const [currentLog, setCurrentLog] = useState(0);
  const reducedMotion = useReducedMotion();

  const progress = Math.round(
    (currentLog / bootLogs.length) * 100
  );

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    if (currentLog < bootLogs.length) {
      const timer = setTimeout(() => {
        setCurrentLog((previous) => previous + 1);
      }, 350);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(onComplete, 1800);

    return () => clearTimeout(timer);
  }, [currentLog, onComplete, reducedMotion]);

  return (
    <motion.div
      className="boot-screen"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="boot-grid" />

      <div className="boot-container">
        <div className="boot-header">
          <span className="boot-dot" />
          UTTAM_OS v1.0.0
          <span className="boot-label">SYSTEM BOOT</span>
        </div>

        <div className="boot-terminal">
          <p className="boot-command">
            uttam@devops:~$ ./initialize.sh
          </p>

          {bootLogs.slice(0, currentLog).map((log) => (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="boot-log"
            >
              <span>[ OK ]</span> {log}
            </motion.div>
          ))}
        </div>

        <div className="boot-progress-info">
          <span>INITIALIZING SYSTEM</span>
          <span>{progress}%</span>
        </div>

        <div
          className="boot-progress"
          role="progressbar"
          aria-label="Portfolio loading"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <motion.div
            className="boot-progress-fill"
            animate={{ width: `${progress}%` }}
          />
        </div>

        {progress === 100 && (
          <motion.div
            className="boot-success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            SYSTEM ONLINE
          </motion.div>
        )}

        <button
          className="boot-skip"
          onClick={onComplete}
        >
          Skip initialization →
        </button>
      </div>
    </motion.div>
  );
}
