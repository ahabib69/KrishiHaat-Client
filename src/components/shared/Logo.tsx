type LogoProps = {
  showName?: boolean;
  className?: string;
};

// Original KrishiHaat mark: two leaves growing out of a harvest basket
const Logo = ({ showName = true, className = "" }: LogoProps) => {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="h-9 w-9 shrink-0"
      >
        <path
          d="M20 18C20 9.5 25.5 4.5 34 4c.4 8.5-4.6 13.6-14 14Z"
          className="fill-primary"
        />
        <path
          d="M19 18c-.3-5.6-4-9-10.5-9.3C8.3 14.4 12 17.8 19 18Z"
          className="fill-success"
        />
        <path
          d="M5.5 22h29l-2.5 10.4a4.5 4.5 0 0 1-4.4 3.4H12.4A4.5 4.5 0 0 1 8 32.4L5.5 22Z"
          className="fill-secondary"
        />
        <path
          d="M14 25.5v7M20 25.5v7M26 25.5v7"
          className="stroke-secondary-content/40"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect
          x="3"
          y="17.5"
          width="34"
          height="5.5"
          rx="2.75"
          className="fill-secondary"
        />
        <rect
          x="3"
          y="17.5"
          width="34"
          height="5.5"
          rx="2.75"
          className="fill-neutral/25"
        />
      </svg>
      {showName && (
        <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
          Krishi<span className="text-primary">Haat</span>
        </span>
      )}
    </span>
  );
};

export default Logo;
