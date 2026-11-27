const ContactExperience = () => {
  return (
    <figure className="card-border rounded-xl overflow-hidden xl:col-span-5 relative min-h-[420px]">
      <img
        src="/images/contact-portrait.png"
        alt="Lorenzo Negri"
        width="1062"
        height="1482"
        className="absolute inset-0 w-full h-full object-cover object-[center_30%]"
      />
      <figcaption className="absolute bottom-0 inset-x-0 bg-black/85 px-6 py-4">
        <span className="block font-semibold text-white">Lorenzo Negri</span>
        <span className="block text-sm text-white-50">Software Engineer</span>
      </figcaption>
    </figure>
  );
};

export default ContactExperience;
