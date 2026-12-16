import Link from "next/link";
import Logo from "@/components/shared/Logo";

const points = [
  "Reserve mangoes, rice, honey and more before the harvest",
  "Pay securely in BDT with SSLCommerz",
  "Every operator is verified by the KrishiHaat team",
];

// Shared layout of the login and register pages
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid flex-1 lg:grid-cols-2">
      <section className="hidden bg-neutral p-12 text-neutral-content lg:flex lg:flex-col lg:justify-between">
        <Link href="/" aria-label="KrishiHaat home" className="w-fit rounded-box bg-base-100 px-3 py-2 text-base-content">
          <Logo />
        </Link>
        <div>
          <h2 className="max-w-md text-4xl font-semibold leading-tight">
            Fresh from the field, reserved in your name.
          </h2>
          <ul className="mt-8 space-y-3 text-neutral-content/85">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-neutral-content/70">Farm-to-home harvest pre-orders across Bangladesh</p>
      </section>

      <section className="flex flex-col justify-center px-4 py-10 sm:px-8">
        <div className="mx-auto w-full max-w-md">
          <Link href="/" aria-label="KrishiHaat home" className="mb-8 inline-block lg:hidden">
            <Logo />
          </Link>
          {children}
        </div>
      </section>
    </main>
  );
}
