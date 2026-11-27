// TODO: Platzhalter "#" durch echte URLs ersetzen.
const instagramUrl = "#";
const linkedinUrl = "#";
const impressumUrl = "#";
const privacyUrl = "#";

const githubUrl = "https://github.com/lorenzo689";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <nav
          aria-label="Legal"
          className="flex items-center justify-center md:justify-start gap-5 text-white-50"
        >
          <a
            href={impressumUrl}
            className="hover:text-white transition-colors duration-300"
          >
            Impressum
          </a>
          <a
            href={privacyUrl}
            className="hover:text-white transition-colors duration-300"
          >
            Privacy Policy
          </a>
        </nav>

        <div className="socials">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="icon"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5 md:size-6"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram profile"
            className="icon"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5 md:size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
            </svg>
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="icon"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5 md:size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M8 10v7M8 7v.01M12 17v-7M12 13c0-2 1.2-3 2.8-3S17.5 11 17.5 13v4" />
            </svg>
          </a>
          <a href="#contact" aria-label="Contact form" className="icon">
            <svg
              viewBox="0 0 24 24"
              className="size-5 md:size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </a>
        </div>

        <p className="md:text-end cursor-default">
          © {new Date().getFullYear()} Lorenzo Negri. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
