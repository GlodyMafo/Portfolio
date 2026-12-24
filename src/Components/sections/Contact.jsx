
import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const contactLinks = [
  {
    label: "Email",
    value: "glodymafokis@gmail.com",
    href: "mailto:glodymafokis@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/glodymafo",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "Explore my repositories",
    href: "https://github.com/GlodyMafo",
    icon: Github,
  },
];

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("loading");
    setErrorMessage("");

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("The contact service is not configured yet.");
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        publicKey
      );

      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus("error");
      setErrorMessage(
        "Your message could not be sent. Please try again or contact me by email."
      );
    }
  };

  const inputClass =
    "w-full border-b border-white/15 bg-transparent py-4 text-sm text-[#F1F0EC] outline-none transition-colors placeholder:text-[#777F8B] focus:border-[#7898BC]";

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#7898BC]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-[#7898BC]">
            07 / Get in touch
          </p>

          <h2 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.06em] text-[#F1F0EC] sm:text-6xl lg:text-8xl">
            Have an idea?
            <span className="block text-[#777F8B]">
              Let's build it.
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-[#A3AAB4]">
            Have a project in mind or simply want to connect?
            Send me a message. I'd be happy to hear from you.
          </p>
        </div>

        <div className="grid gap-16 border-t border-white/10 pt-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="mb-8 text-xs uppercase tracking-[0.2em] text-[#777F8B]">
              Contact information
            </p>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {contactLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      link.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <div className="flex items-center gap-4">
                      <Icon size={18} className="text-[#7898BC]" />

                      <div>
                        <p className="text-sm font-medium text-[#F1F0EC]">
                          {link.label}
                        </p>

                        <p className="mt-1 text-xs text-[#777F8B]">
                          {link.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-[#777F8B] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#7898BC]"
                    />
                  </a>
                );
              })}
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-[#A3AAB4]">
              <MapPin size={16} className="text-[#7898BC]" />
              <span>Lubumbashi, Democratic Republic of the Congo</span>
            </div>
          </div>

          <div>
            <div className="mb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#777F8B]">
                Send a message
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs text-[#A3AAB4]"
                  >
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    autoComplete="name"
                    maxLength={100}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs text-[#A3AAB4]"
                  >
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs text-[#A3AAB4]"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  maxLength={150}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs text-[#A3AAB4]"
                >
                  Your message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about your project or idea..."
                  rows={5}
                  maxLength={5000}
                  required
                  className={`${inputClass} resize-y`}
                />
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-3 text-sm text-emerald-400"
                >
                  <CheckCircle2 size={18} />
                  Your message has been sent successfully.
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-3 text-sm text-red-400"
                >
                  <AlertCircle size={18} />
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="group inline-flex items-center gap-4 rounded-full border border-white/15 bg-[#F1F0EC] px-7 py-4 text-sm font-medium text-[#090B0F] transition-all duration-300 hover:bg-[#7898BC] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === "loading" ? "Sending..." : "Send message"}

                <Send
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
