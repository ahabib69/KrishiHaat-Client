import Link from "next/link";
import Logo from "@/components/shared/Logo";

// Shared layout of the three pages SSLCommerz sends the buyer back to
export default function PaymentLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="container-page flex flex-1 flex-col py-8">
      <header>
        <Link href="/" aria-label="KrishiHaat home" className="inline-block">
          <Logo />
        </Link>
      </header>
      <div className="mx-auto w-full max-w-xl flex-1 py-10 lg:py-16">{children}</div>
    </main>
  );
}
