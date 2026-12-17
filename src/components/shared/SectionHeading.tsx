type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  id?: string;
};

// Small label + heading + one line of text, the same at the top of every section
const SectionHeading = ({ eyebrow, title, text, id }: SectionHeadingProps) => {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-base-content/75">{text}</p>}
    </div>
  );
};

export default SectionHeading;
