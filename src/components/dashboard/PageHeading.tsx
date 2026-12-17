type PageHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  // Buttons or links that belong to the whole page, shown on the right
  children?: React.ReactNode;
};

// The top of every dashboard page: small label, the one h1 of the page and a line of text
const PageHeading = ({ eyebrow, title, text, children }: PageHeadingProps) => {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-2 break-words text-3xl font-semibold">{title}</h1>
        {text && <p className="mt-2 max-w-2xl text-base-content/75">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
};

export default PageHeading;
