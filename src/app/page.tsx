import {
  Apple,
  ArrowRight,
  BadgeCheck,
  Banknote,
  CalendarDays,
  Carrot,
  CircleCheck,
  Eye,
  Fish,
  Flame,
  Milk,
  PackageCheck,
  Scale,
  ShieldCheck,
  ShoppingBasket,
  Sprout,
  Truck,
  Wheat,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import HarvestCalendar from "@/components/home/HarvestCalendar";
import LatestBatches from "@/components/home/LatestBatches";
import FadeIn from "@/components/shared/FadeIn";
import SectionHeading from "@/components/shared/SectionHeading";

const heroPoints = ["Order in whole kilograms", "Pay online in taka", "Stock is reserved only after payment"];

// The six categories of the catalog (same names as lib/batch.ts), each with its own icon
const categories = [
  { name: "Fruit", icon: Apple, text: "Mango, litchi and other orchard fruit" },
  { name: "Vegetable", icon: Carrot, text: "Potato, tomato and winter vegetables" },
  { name: "Rice & Grain", icon: Wheat, text: "Freshly milled rice from the new harvest" },
  { name: "Fish", icon: Fish, text: "River fish, iced soon after the catch" },
  { name: "Honey & Dairy", icon: Milk, text: "Raw honey and dairy from small producers" },
  { name: "Spice", icon: Flame, text: "Sun-dried chilli, turmeric and more" },
];

const steps = [
  {
    icon: Sprout,
    title: "An operator lists a batch",
    text: "A verified farmer group announces a harvest before it is ready: the crop, the district, the harvest date, the price per kg and how many kilograms there are.",
  },
  {
    icon: ShoppingBasket,
    title: "You pre-order in kilograms",
    text: "Choose a batch, enter how many kilograms your family needs and where it should be delivered.",
  },
  {
    icon: ShieldCheck,
    title: "You pay online",
    text: "You pay in taka on the SSLCommerz payment page. Your kilograms are taken from the batch only after the payment is verified.",
  },
  {
    icon: Truck,
    title: "The harvest comes to you",
    text: "After the harvest date the operator dispatches the batch, and the order is marked as delivered when it reaches you.",
  },
];

const buyerBenefits = [
  "You know which farm group and which district your food comes from",
  "The price per kg, the delivery charge and the harvest date are shown before you order",
  "Your share of the harvest is reserved in your name before it is picked",
  "An order that was not paid does not hold any stock and costs you nothing",
];

const operatorBenefits = [
  "Orders arrive before the harvest, so you know how much is already sold",
  "You set your own price per kg, minimum order and delivery charge",
  "Buyers pay in advance, online, in taka",
  "Each batch shows how many kilograms are reserved and how many are left",
];

const trustPoints = [
  {
    icon: BadgeCheck,
    title: "Verified operators",
    text: "A new operator account cannot list a batch until the KrishiHaat admin has verified it.",
  },
  {
    icon: Banknote,
    title: "Totals calculated by the server",
    text: "The amount you pay is calculated from the price saved with the batch, never from a number sent by the browser.",
  },
  {
    icon: PackageCheck,
    title: "No overselling",
    text: "Stock goes down only when a payment is verified, and never below zero. A sold-out batch is clearly marked.",
  },
  {
    icon: Eye,
    title: "Everything on the page",
    text: "Harvest date, available kilograms, minimum order and delivery charge are public on every batch.",
  },
];

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="border-b border-base-300 bg-base-200">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <FadeIn>
            <p className="eyebrow">Farm-to-home harvest pre-order</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Pre-order this season&apos;s harvest, straight from the farmer
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-base-content/80">
              KrishiHaat is a marketplace where families reserve mangoes, rice, honey and more in kilograms before the
              harvest, pay securely online, and receive it from farmer groups across Bangladesh.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/batches" className="btn btn-primary btn-lg">
                Browse Harvest
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a href="#latest-batches" className="btn btn-outline btn-lg">
                Explore Batches
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-base-content/80">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CircleCheck className="h-4 w-4 text-success" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.1} className="relative">
            <Image
              src="/images/hero-mangoes.jpg"
              alt="A pile of freshly picked green and red mangoes"
              width={1200}
              height={800}
              priority
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="aspect-[4/3] w-full rounded-box object-cover shadow-xl"
            />
            <div className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-box bg-base-100 p-3 pr-5 shadow-lg sm:bottom-6 sm:left-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-content">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-snug">
                <span className="block font-semibold">Reserved by the kilogram</span>
                <span className="text-base-content/75">before the harvest is picked</span>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="latest-batches" aria-labelledby="latest-batches-title" className="container-page scroll-mt-20 py-14 lg:py-20">
        <FadeIn>
          <SectionHeading
            id="latest-batches-title"
            eyebrow="Just listed"
            title="Latest open batches"
            text="The newest harvests that operators have opened for pre-order."
          />
        </FadeIn>
        <div className="mt-10">
          <LatestBatches />
        </div>
      </section>

      <section aria-labelledby="categories-title" className="border-y border-base-300 bg-base-200">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <SectionHeading id="categories-title" eyebrow="Shop by category" title="What would you like to reserve?" />
          </FadeIn>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <li key={category.name}>
                <Link
                  href={`/batches?category=${encodeURIComponent(category.name)}`}
                  className="flex h-full items-center gap-4 rounded-box border border-base-300 bg-base-100 p-5 transition-colors hover:border-primary"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <category.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold">{category.name}</span>
                    <span className="text-sm text-base-content/75">{category.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-title" className="container-page py-14 lg:py-20">
        <FadeIn>
          <SectionHeading
            id="how-title"
            eyebrow="How KrishiHaat works"
            title="From the field to your door in four steps"
          />
        </FadeIn>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="h-full">
              <FadeIn delay={index * 0.08} className="h-full rounded-box border border-base-300 bg-base-100 p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-content">
                    <step.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-display text-4xl font-semibold text-base-300" aria-hidden="true">
                    {index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-base-content/75">{step.text}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="benefits-title" className="bg-primary text-primary-content">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-content/80">Why pre-order</p>
            <h2 id="benefits-title" className="mt-3 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
              Good for the family that eats it and the farmer who grows it
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <FadeIn className="rounded-box bg-base-100 p-6 text-base-content sm:p-8">
              <h3 className="text-2xl font-semibold">For buyers</h3>
              <ul className="mt-5 space-y-3">
                {buyerBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link href="/batches" className="btn btn-primary mt-6">
                Browse batches
              </Link>
            </FadeIn>
            <FadeIn delay={0.1} className="rounded-box bg-base-100 p-6 text-base-content sm:p-8">
              <h3 className="text-2xl font-semibold">For farmers and operators</h3>
              <ul className="mt-5 space-y-3">
                {operatorBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link href="/register" className="btn btn-outline btn-primary mt-6">
                Register as an operator
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      <section aria-labelledby="trust-title" className="container-page py-14 lg:py-20">
        <FadeIn>
          <SectionHeading
            id="trust-title"
            eyebrow="Trust and transparency"
            title="Rules that protect both sides of every order"
            text="These are not promises on a poster. They are how the marketplace is built."
          />
        </FadeIn>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point, index) => (
            <li key={point.title}>
              <FadeIn delay={index * 0.08}>
                <point.icon className="h-8 w-8 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold">{point.title}</h3>
                <p className="mt-2 leading-relaxed text-base-content/75">{point.text}</p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="calendar-title" className="border-t border-base-300 bg-base-200">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <SectionHeading
              id="calendar-title"
              eyebrow="Harvest calendar"
              title="Every crop has its season"
              text="Food tastes best when it is picked in its own season. These are the crops in the KrishiHaat catalog and when each one is harvested."
            />
          </FadeIn>
          <div className="mt-10">
            <HarvestCalendar />
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-base-content/75">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            Choose a crop to see the batches that are open for it.
          </p>
        </div>
      </section>
    </main>
  );
}
