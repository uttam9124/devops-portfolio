import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Send,
  GitBranch,
  ExternalLink,
  MapPin,
  LoaderCircle,
  CheckCircle,
  AlertCircle,
  Terminal,
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  title: "",
  message: "",
};

export default function Contact() {
  const reducedMotion = useReducedMotion();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus("idle");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name.trim(),
          email: form.email.trim(),
          title: form.title.trim(),
          message: form.message.trim(),
          time: new Date().toLocaleString("en-IN"),
        },
        {
          publicKey:
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <motion.div
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 30 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: reducedMotion ? 0 : 0.7,
        }}
      >
        <p className="section-command">
          uttam@devops:~$ ./connect.sh
        </p>

        <h2 className="section-heading">
          Let's <span>Connect</span>
        </h2>

        <p className="section-subtitle">
          Open to opportunities. Ready to build reliable systems.
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-availability">
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <h3>Have an opportunity for me?</h3>

            <p>
              I am actively seeking entry-level DevOps,
              Cloud Engineering, and Infrastructure
              Automation opportunities.
            </p>

            <p>
              Feel free to reach out for job opportunities,
              technical collaborations, or professional networking.
            </p>

            <a
              className="contact-link"
              href="mailto:uttamkumarbehera2004@gmail.com"
            >
              <Mail size={24} />
              <div>
                <small>EMAIL</small>
                <span>
                  uttamkumarbehera2004@gmail.com
                </span>
              </div>
            </a>

            <a
              className="contact-link"
              href="https://github.com/uttam9124"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch size={24} />
              <div>
                <small>GITHUB</small>
                <span>github.com/uttam9124</span>
              </div>
            </a>

            <a
              className="contact-link"
              href="https://www.linkedin.com/in/uttam-kumar-behera-13426a428/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={24} />
              <div>
                <small>LINKEDIN</small>
                <span>Connect with me</span>
              </div>
            </a>

            <div className="contact-link">
              <MapPin size={24} />
              <div>
                <small>LOCATION</small>
                <span>Bangalore, Karnataka, India</span>
              </div>
            </div>
          </div>

          <div className="contact-terminal">
            <div className="contact-terminal-header">
              <Terminal size={20} />
              <span>COMMUNICATION_SYSTEM</span>
              <span className="contact-online">
                ONLINE
              </span>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <label htmlFor="contact-name">
                01. YOUR NAME
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={100}
                disabled={loading}
              />

              <label htmlFor="contact-email">
                02. EMAIL ADDRESS
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
                maxLength={254}
                disabled={loading}
              />

              <label htmlFor="contact-title">
                03. SUBJECT
              </label>

              <input
                id="contact-title"
                type="text"
                name="title"
                placeholder="DevOps Job Opportunity"
                value={form.title}
                onChange={handleChange}
                required
                maxLength={150}
                disabled={loading}
              />

              <label htmlFor="contact-message">
                04. MESSAGE
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={6}
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                required
                maxLength={3000}
                disabled={loading}
              />

              <button
                type="submit"
                className="contact-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle
                      size={20}
                      className="contact-spinner"
                    />
                    TRANSMITTING...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    TRANSMIT MESSAGE
                  </>
                )}
              </button>

              <div aria-live="polite">
                {status === "success" && (
                  <div className="contact-success">
                    <CheckCircle size={20} />
                    Message sent successfully!
                  </div>
                )}

                {status === "error" && (
                  <div className="contact-error">
                    <AlertCircle size={20} />
                    Transmission failed. Please try again.
                  </div>
                )}
              </div>

              <div className="contact-system-status">
                {loading
                  ? "SYSTEM STATUS: TRANSMITTING"
                  : status === "success"
                  ? "SYSTEM STATUS: TRANSMISSION COMPLETE"
                  : status === "error"
                  ? "SYSTEM STATUS: TRANSMISSION FAILED"
                  : "SYSTEM STATUS: READY TO TRANSMIT"}
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
