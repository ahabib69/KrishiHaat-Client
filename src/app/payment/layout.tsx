// Shared layout of the three pages SSLCommerz sends the buyer back to
export default function PaymentLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="container-page flex-1 py-10 lg:py-16">
      <div className="mx-auto w-full max-w-xl">{children}</div>
    </main>
  );
}
