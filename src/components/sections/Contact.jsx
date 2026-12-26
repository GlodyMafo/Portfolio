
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

    if (status === "error" || status === "success") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (status === "loading") return;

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
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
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
    "w-full border-b border-white/15 bg-transparent py-4 text-sm text-[#F1F0EC] outline-none transition-all duration-300 placeholder:text-[#777F8B] focus:border-[#7898BC] focus:placeholder:text-white/20";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-white/10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#7898BC]/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-[#7898BC]">
            07 / Get in touch
          </p>

          <h2
            id="contact-title"
            className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.06em] text-[#F1F0EC] sm:text-6xl lg:text-7xl"
          >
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

        {/* Main content */}
        <div className="grid gap-16 border-t border-white/10 pt-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          {/* Contact information */}
          <div>
            <p className="mb-8 text-xs uppercase tracking-[0.2em] text-[#777F8B]">
              Contact information
            </p>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                const isEmail = link.href.startsWith("mailto:");

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noopener noreferrer"}
                    aria-label={`${link.label}: ${link.value}`}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors duration-300 hover:bg-white/[0.015]"
                  >
                    <div className="flex items-center gap-4">
                      <Icon
                        size={18}
                        strokeWidth={1.6}
                        className="shrink-0 text-[#7898BC] transition-transform duration-300 group-hover:scale-110"
                      />

                      <div>
                        <p className="text-sm font-medium text-[#F1F0EC] transition-colors duration-300 group-hover:text-white">
                          {link.label}
                        </p>

                        <p className="mt-1 text-xs text-[#777F8B] transition-colors duration-300 group-hover:text-[#A3AAB4]">
                          {link.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#777F8B] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#7898BC]"
                    />
                  </a>
                );
              })}
            </div>

            {/* Location */}
            <div className="mt-10 flex items-center gap-3 text-sm text-[#A3AAB4]">
              <MapPin size={16} className="shrink-0 text-[#7898BC]" />
              <span>Lubumbashi, Democratic Republic of the Congo</span>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <div className="mb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#777F8B]">
                Send a message
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-8"
              aria-busy={status === "loading"}
            >
              {/* Name and email */}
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
                    disabled={status === "loading"}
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
                    disabled={status === "loading"}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}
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
                  disabled={status === "loading"}
                  className={inputClass}
                />
              </div>

              {/* Message */}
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
                  disabled={status === "loading"}
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Feedback */}
              <div aria-live="polite" aria-atomic="true">
                {status === "success" && (
                  <div className="flex items-start gap-3 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.045] p-4 text-sm text-emerald-400 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />

                    <div>
                      <p className="font-medium">
                        Message sent successfully.
                      </p>
                      <p className="mt-1 text-xs leading-5 text-emerald-300/65">
                        Thank you for reaching out. I'll get back to you as soon as possible.
                      </p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-400/15 bg-red-400/[0.045] p-4 text-sm text-red-400 animate-in fade-in slide-in-from-bottom-2 duration-300"
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />

                    <div>
                      <p className="font-medium">
                        Unable to send your message.
                      </p>
                      <p className="mt-1 text-xs leading-5 text-red-300/65">
                        {errorMessage}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="group inline-flex min-h-14 items-center gap-4 rounded-full border border-white/15 bg-[#F1F0EC] px-7 py-4 text-sm font-medium text-[#090B0F] transition-all duration-300 hover:border-[#7898BC] hover:bg-[#7898BC] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === "loading" ? "Sending..." : "Send message"}

                <Send
                  size={16}
                  className={`transition-transform duration-300 ${
                    status === "loading"
                      ? "animate-pulse"
                      : "group-hover:translate-x-1"
                  }`}
                />
              </button>
            </form>
          </div>
        </div>

        {/* Personal signature */}
        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-7 pb-0 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#777F8B]">
            Open to meaningful projects around the word.
          </p>

          <span className="text-[10px] tracking-[0.12em] text-white/25">
            Let's create something meaningful.
          </span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
