import { useRef, useState, type ChangeEvent, type SyntheticEvent } from "react";
import emailjs from "@emailjs/browser";
import ContactExperience from "../components/ContactExperience";
import TitleHeader from "../components/TitleHeader";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COOLDOWN_MS = 10_000;

const Contact = () => {
  const lastSentAt = useRef(0);
  const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID || import.meta.env.VITE_APP_EMAILJS_SERVCE_ID;
  const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [submissionState, setSubmissionState] = useState<
    "success" | "error" | null
  >(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (submissionMessage) {
      setSubmissionMessage("");
      setSubmissionState(null);
    }
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    if (!serviceId || !templateId || !publicKey) {
      setSubmissionState("error");
      setSubmissionMessage(
        "The contact form is temporarily unavailable. Email me at lorenzo.negri@web.de instead.",
      );
      return;
    }

    const form = event.currentTarget;
    // Honeypot: real users never fill this hidden field, bots usually do.
    const honeypot = (
      form.elements.namedItem("website") as HTMLInputElement | null
    )?.value;
    if (honeypot) {
      setFormData({ name: "", email: "", message: "" });
      setSubmissionState("success");
      setSubmissionMessage(
        "Thanks for your message. I'll get back to you soon.",
      );
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    if (!name || !email || !message) {
      setSubmissionState("error");
      setSubmissionMessage("Please fill in all fields before sending.");
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setSubmissionState("error");
      setSubmissionMessage("Please enter a valid email address.");
      return;
    }

    const now = Date.now();
    if (now - lastSentAt.current < COOLDOWN_MS) {
      setSubmissionState("error");
      setSubmissionMessage(
        "Please wait a few seconds before sending another message.",
      );
      return;
    }

    setLoading(true);
    setSubmissionMessage("");
    setSubmissionState(null);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          email,
          message,
          from_name: name,
          from_email: email,
          reply_to: email,
          user_name: name,
          user_email: email,
          time: new Date().toLocaleString("en-GB", {
            dateStyle: "medium",
            timeStyle: "short",
          }),
        },
        { publicKey },
      );

      lastSentAt.current = Date.now();
      setFormData({ name: "", email: "", message: "" });
      setSubmissionState("success");
      setSubmissionMessage(
        "Thanks for your message. I'll get back to you soon.",
      );
    } catch (error) {
      const status =
        typeof error === "object" && error !== null && "status" in error
          ? Number((error as { status: unknown }).status)
          : 0;
      setSubmissionState("error");
      if (status === 429) {
        setSubmissionMessage(
          "Too many requests right now. Please try again in a moment.",
        );
      } else if (status === 400 || status === 401 || status === 403) {
        setSubmissionMessage(
          "The contact form is temporarily unavailable. Email me at lorenzo.negri@web.de instead.",
        );
      } else if (!navigator.onLine || status === 0) {
        setSubmissionMessage(
          "Network problem. Check your connection and try again.",
        );
      } else {
        setSubmissionMessage(
          "Your message could not be sent. Please try again.",
        );
      }
      console.error("EmailJS send failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="flex flex-center section-padding !mt-10 md:!mt-16 scroll-mt-28 pb-20 md:pb-40"
    >
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader title="Let's Get in Touch" sub="Contact Me" />
        <p className="mx-auto mt-6 max-w-xl text-center text-lg text-blue-50">
          Have a project or question in mind? Tell me what you&apos;re working
          on.
        </p>

        <div className="grid-12-cols mt-12 md:mt-16 items-stretch">
          <form
            onSubmit={handleSubmit}
            aria-busy={loading}
            noValidate
            className="relative card-border rounded-xl p-6 md:p-10 xl:col-span-7 space-y-6"
          >
            <div
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
            >
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div>
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
                placeholder="Your name"
                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white-50"
              />
            </div>

            <div>
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
                placeholder="Your email address"
                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white-50"
              />
            </div>

            <div>
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                required
                placeholder="Tell me about your project"
                className="resize-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white-50"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-white text-black font-semibold rounded-md transition-colors hover:bg-white-50 disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
            {submissionMessage && (
              <p
                role={submissionState === "error" ? "alert" : "status"}
                className="text-blue-50"
              >
                {submissionMessage}
              </p>
            )}
            <p className="text-sm text-blue-50">
              Prefer email? <a className="contact-email-link" href="mailto:lorenzo.negri@web.de">lorenzo.negri@web.de</a>
            </p>
            <p className="text-sm text-blue-50">
              Your message is sent through EmailJS. <a className="contact-email-link" href="/privacy.html">Privacy Policy</a>
            </p>
          </form>

          <ContactExperience />
        </div>
      </div>
    </section>
  );
};

export default Contact;
