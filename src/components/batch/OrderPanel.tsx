"use client";

import { Ban, Info, LogIn } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { getOrderBlock } from "@/lib/batch";
import { formatKg, formatTaka } from "@/lib/format";
import type { Batch } from "@/types/batch";
import OrderForm from "./OrderForm";

type OrderPanelProps = {
  batch: Batch;
  // Called when the server says the stock is different from what the page shows
  onStockChange: () => void;
};

// The box next to the batch: price, and whatever this visitor may do with the batch.
//   batch closed or sold out -> the reason, no form
//   visitor                  -> a link to log in (and back to this page afterwards)
//   operator or admin        -> a note that only buyers order
//   buyer                    -> the order form
// This only decides what is shown. POST /api/orders checks the token, the role and the batch again.
const OrderPanel = ({ batch, onStockChange }: OrderPanelProps) => {
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  const block = getOrderBlock(batch);
  const user = session?.user;

  return (
    <aside aria-label="Pre-order" className="rounded-box border border-base-300 bg-base-100 p-5 sm:p-6 lg:sticky lg:top-24">
      <p className="font-display text-4xl font-semibold text-primary">
        {formatTaka(batch.pricePerKg)}
        <span className="font-sans text-base font-normal text-base-content/70"> per kg</span>
      </p>
      <p className="mt-1 text-sm text-base-content/75">
        Minimum order {formatKg(batch.minOrderKg)} · Delivery {formatTaka(batch.deliveryCharge)} per order
      </p>

      <div className="mt-5 border-t border-base-300 pt-5">
        {block && (
          <div role="status" className="rounded-box bg-base-200 p-5 text-center">
            <Ban className="mx-auto h-8 w-8 text-error" aria-hidden="true" />
            <p className="mt-2 font-display text-2xl font-semibold uppercase tracking-wide text-error">{block.label}</p>
            <p className="mt-2 text-base-content/80">{block.message}</p>
            <Link href="/batches" className="btn btn-outline btn-sm mt-4">
              See other batches
            </Link>
          </div>
        )}

        {!block && isPending && <div className="skeleton h-64 w-full" role="status" aria-label="Checking your login" />}

        {!block && !isPending && !user && (
          <div className="text-center">
            <h2 className="text-xl font-semibold">Log in to pre-order</h2>
            <p className="mt-2 text-base-content/75">
              With a buyer account you can reserve from {formatKg(batch.minOrderKg)} up to{" "}
              {formatKg(batch.availableKg)} of this batch.
            </p>
            <Link href={`/login?redirect=${encodeURIComponent(pathname)}`} className="btn btn-primary mt-5 w-full">
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Log in to order
            </Link>
            <p className="mt-3 text-sm text-base-content/75">
              New to KrishiHaat?{" "}
              <Link href="/register" className="link link-primary font-medium">
                Create an account
              </Link>
            </p>
          </div>
        )}

        {!block && user && user.role !== "user" && (
          <div role="note" className="rounded-box bg-base-200 p-5">
            <p className="flex items-center gap-2 font-semibold">
              <Info className="h-5 w-5 shrink-0 text-info" aria-hidden="true" />
              Only buyers can place orders
            </p>
            <p className="mt-2 text-base-content/80">
              You are logged in as {user.role === "admin" ? "an admin" : "an operator"}. You can browse every batch,
              but orders are placed from a buyer account.
            </p>
          </div>
        )}

        {!block && user && user.role === "user" && (
          <OrderForm batch={batch} user={user} onStockChange={onStockChange} />
        )}
      </div>
    </aside>
  );
};

export default OrderPanel;
