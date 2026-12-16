import { Leaf, MapPin, Search } from "lucide-react";
import ApiStatus from "@/components/foundation/ApiStatus";
import ToastDemo from "@/components/foundation/ToastDemo";
import AuthLinks from "@/components/shared/AuthLinks";
import FadeIn from "@/components/shared/FadeIn";
import Logo from "@/components/shared/Logo";

// Foundation page: shows the design system and confirms the API connection.
// The real home page replaces this in Phase 6.

const colors = [
  { name: "Primary", note: "Leaf green", className: "bg-primary text-primary-content" },
  { name: "Secondary", note: "Clay", className: "bg-secondary text-secondary-content" },
  { name: "Accent", note: "Harvest gold", className: "bg-accent text-accent-content" },
  { name: "Neutral", note: "Deep field", className: "bg-neutral text-neutral-content" },
  { name: "Base 100", note: "Cream", className: "bg-base-100 text-base-content" },
  { name: "Base 200", note: "Warm sand", className: "bg-base-200 text-base-content" },
  { name: "Base 300", note: "Husk", className: "bg-base-300 text-base-content" },
  { name: "Error", note: "Chili red", className: "bg-error text-error-content" },
];

const statusBadges = [
  { group: "Batch", items: [
    { label: "Open", className: "badge-success" },
    { label: "Dispatched", className: "badge-info" },
    { label: "Delivered", className: "badge-neutral" },
    { label: "Cancelled", className: "badge-error" },
    { label: "Sold out", className: "badge-warning" },
  ] },
  { group: "Order", items: [
    { label: "Pending", className: "badge-ghost" },
    { label: "Confirmed", className: "badge-success" },
    { label: "Failed", className: "badge-error" },
  ] },
  { group: "Payment", items: [
    { label: "Paid", className: "badge-success badge-outline" },
    { label: "Unpaid", className: "badge-outline" },
    { label: "Refund pending", className: "badge-warning" },
  ] },
];

export default function FoundationPage() {
  return (
    <main className="container-page flex-1 py-8 lg:py-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Logo />
        <div className="flex flex-wrap items-center gap-3">
          <ApiStatus />
          <AuthLinks />
        </div>
      </header>

      <FadeIn className="mt-14 max-w-3xl lg:mt-20">
        <p className="eyebrow">Farm-to-home harvest pre-order</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
          Pre-order This Season&apos;s Harvest, Straight From the Farmer
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-base-content/75">
          KrishiHaat lets families reserve mangoes, rice, honey and more in kilograms before the
          harvest, pay securely, and receive it fresh from verified farmer groups across Bangladesh.
        </p>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-base-200 px-4 py-2 text-sm font-medium">
          <Leaf className="h-4 w-4 text-primary" aria-hidden="true" />
          Foundation preview: design system, accounts and login
        </p>
      </FadeIn>

      <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-2">
        <FadeIn>
          <section className="card h-full border border-base-300 bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl">Colour palette</h2>
              <ul className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {colors.map((color) => (
                  <li
                    key={color.name}
                    className={`rounded-box border border-base-300 p-3 ${color.className}`}
                  >
                    <p className="text-sm font-semibold">{color.name}</p>
                    <p className="text-xs opacity-80">{color.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={0.1}>
          <section className="card h-full border border-base-300 bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl">Typography</h2>
              <div className="mt-2 space-y-3">
                <p className="font-display text-3xl font-semibold">Fraunces for headings</p>
                <p className="font-display text-xl">Himsagar mangoes from Rajshahi</p>
                <p className="leading-relaxed">
                  DM Sans for body text, forms and tables. It stays readable at small
                  sizes on mobile screens.
                </p>
                <p className="text-sm text-base-content/70">
                  Small text for hints, harvest dates and table captions.
                </p>
              </div>
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="card h-full border border-base-300 bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl">Buttons and toasts</h2>
              <div className="mt-2 flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary">Primary</button>
                <button type="button" className="btn btn-secondary">Secondary</button>
                <button type="button" className="btn btn-accent">Accent</button>
                <button type="button" className="btn btn-outline btn-primary">Outline</button>
                <button type="button" className="btn btn-ghost">Ghost</button>
              </div>
              <p className="mt-4 text-sm text-base-content/70">
                Notifications use Sonner toasts instead of browser alerts.
              </p>
              <ToastDemo />
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={0.1}>
          <section className="card h-full border border-base-300 bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl">Status badges</h2>
              <dl className="mt-2 space-y-4">
                {statusBadges.map((row) => (
                  <div key={row.group} className="flex flex-wrap items-center gap-2">
                    <dt className="w-20 text-sm font-semibold">{row.group}</dt>
                    {row.items.map((item) => (
                      <dd key={item.label} className={`badge ${item.className} font-medium`}>
                        {item.label}
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </FadeIn>

        <FadeIn className="lg:col-span-2">
          <section className="card border border-base-300 bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl">Form fields</h2>
              <div className="mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <label className="form-control">
                  <span className="mb-1.5 block text-sm font-medium">Search harvests</span>
                  <span className="input w-full">
                    <Search className="h-4 w-4 opacity-60" aria-hidden="true" />
                    <input type="search" placeholder="Mango, Miniket rice, honey" />
                  </span>
                </label>
                <label className="form-control">
                  <span className="mb-1.5 block text-sm font-medium">District</span>
                  <span className="select w-full">
                    <MapPin className="h-4 w-4 opacity-60" aria-hidden="true" />
                    <select defaultValue="Rajshahi">
                      <option>Rajshahi</option>
                      <option>Dinajpur</option>
                      <option>Sylhet</option>
                    </select>
                  </span>
                </label>
                <label className="form-control">
                  <span className="mb-1.5 block text-sm font-medium">Quantity (kg)</span>
                  <input type="number" min={1} defaultValue={5} className="input w-full" />
                </label>
              </div>
            </div>
          </section>
        </FadeIn>
      </div>
    </main>
  );
}
