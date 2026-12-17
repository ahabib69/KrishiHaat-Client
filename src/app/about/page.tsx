import { BadgeCheck, CircleCheck, Eye, Receipt, Scale, Sprout, Target, Telescope } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/shared/FadeIn";
import SectionHeading from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description: "What KrishiHaat is, the problem it solves and how harvest pre-orders work.",
};

const modelSteps = [
  {
    title: "A batch is one harvest",
    text: "An operator lists one harvest of one crop as a batch: so many kilograms, at a fixed price per kg, ready on a stated harvest date.",
  },
  {
    title: "Buyers reserve part of it",
    text: "A buyer orders a whole number of kilograms, at least the minimum order of the batch and never more than what is left.",
  },
  {
    title: "Payment confirms the order",
    text: "The buyer pays online through SSLCommerz. The order is confirmed and the kilograms leave the batch only when that payment is verified.",
  },
  {
    title: "The batch closes on harvest day",
    text: "Ordering stops when the batch is sold out or the harvest date arrives. The operator then dispatches and delivers the orders.",
  },
];

const buyerBenefits = [
  "See the farm group, the district and the harvest date before you pay",
  "Buy the quantity your household needs, in kilograms",
  "The price and the delivery charge are fixed when you place the order",
  "A failed or cancelled payment reserves nothing and confirms nothing",
];

const operatorBenefits = [
  "Know how much of the harvest is sold before it is picked",
  "Decide your own price, minimum order and delivery charge",
  "Receive orders that are already paid online",
  "Manage only your own batches and their orders",
];

const transparencyPoints = [
  {
    icon: BadgeCheck,
    title: "Operators are verified first",
    text: "Anyone can register as an operator, but the account cannot list a batch until the admin has verified it.",
  },
  {
    icon: Receipt,
    title: "The server does the arithmetic",
    text: "The total of an order is quantity times the saved price per kg plus the delivery charge of the batch, calculated on the server.",
  },
  {
    icon: Scale,
    title: "Stock is counted once",
    text: "Kilograms are taken from a batch one time for one verified payment, and a batch can never go below zero.",
  },
  {
    icon: Eye,
    title: "Status is always visible",
    text: "Every batch shows whether it is open, sold out, dispatched, delivered or cancelled, and how much stock is left.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1">
      <section className="border-b border-base-300 bg-base-200">
        <div className="container-page py-12 lg:py-20">
          <FadeIn className="max-w-3xl">
            <p className="eyebrow">About KrishiHaat</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              A haat where the harvest is sold before it is picked
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-base-content/80">
              &ldquo;Krishi&rdquo; means farming and a &ldquo;haat&rdquo; is a village market. KrishiHaat is an online
              version of that market for Bangladesh: farmer groups list the harvest that is coming, and families
              pre-order their share of it in kilograms.
            </p>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="problem-title" className="container-page py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <FadeIn>
            <SectionHeading id="problem-title" eyebrow="The problem" title="Two sides that never meet" />
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-base-content/80">
              <p>
                A farmer usually learns how much of a harvest will sell, and at what price, only after it has been
                picked. Fresh produce cannot wait, so whatever is offered on that day often has to be accepted.
              </p>
              <p>
                A family in the city is on the other side of the same problem. The food on the table has passed through
                several hands, and it is hard to know which field it came from or when it was harvested.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionHeading eyebrow="Our answer" title="Let the buyer order before the harvest" />
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-base-content/80">
              <p>
                KrishiHaat puts the two sides on one page. The operator of a farmer group publishes the harvest in
                advance with a price, a date and a quantity. Buyers reserve what they need and pay for it online.
              </p>
              <p>
                The farmer goes into harvest day knowing what is already sold. The buyer knows who grew the food, where,
                and on which day it leaves the field.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="model-title" className="border-y border-base-300 bg-base-200">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <SectionHeading
              id="model-title"
              eyebrow="The pre-order model"
              title="How a batch works"
              text="Everything on KrishiHaat is sold in batches, and every batch follows the same four rules."
            />
          </FadeIn>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2">
            {modelSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-box border border-base-300 bg-base-100 p-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-primary-content"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-base-content/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="container-page py-14 lg:py-20">
        <FadeIn>
          <SectionHeading id="benefits-title" eyebrow="Who it is for" title="What each side gets" />
        </FadeIn>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <FadeIn className="rounded-box border border-base-300 bg-base-100 p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">Buyers</h3>
            <ul className="mt-5 space-y-3">
              {buyerBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.1} className="rounded-box border border-base-300 bg-base-100 p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">Farmers and operators</h3>
            <ul className="mt-5 space-y-3">
              {operatorBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="transparency-title" className="border-y border-base-300 bg-base-200">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <SectionHeading
              id="transparency-title"
              eyebrow="Transparency"
              title="How the marketplace keeps orders honest"
            />
          </FadeIn>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {transparencyPoints.map((point) => (
              <li key={point.title}>
                <point.icon className="h-8 w-8 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold">{point.title}</h3>
                <p className="mt-2 leading-relaxed text-base-content/75">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Mission and vision" className="container-page py-14 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn className="rounded-box bg-primary p-6 text-primary-content sm:p-8">
            <Target className="h-9 w-9 text-accent" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">Our mission</h2>
            <p className="mt-3 text-lg leading-relaxed text-primary-content/90">
              To give farmer groups a simple way to sell a harvest before it is picked, and to give families a clear,
              fair way to buy it directly.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="rounded-box bg-neutral p-6 text-neutral-content sm:p-8">
            <Telescope className="h-9 w-9 text-accent" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">Our vision</h2>
            <p className="mt-3 text-lg leading-relaxed text-neutral-content/90">
              A Bangladesh where every household can know the farmer behind its food, and every harvest has a buyer
              waiting for it.
            </p>
          </FadeIn>
        </div>

        <FadeIn className="mt-12 flex flex-col items-center gap-4 text-center">
          <Sprout className="h-10 w-10 text-primary" aria-hidden="true" />
          <h2 className="text-2xl font-semibold sm:text-3xl">See what is being harvested next</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/batches" className="btn btn-primary">
              Browse batches
            </Link>
            <Link href="/register" className="btn btn-outline">
              Create an account
            </Link>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
