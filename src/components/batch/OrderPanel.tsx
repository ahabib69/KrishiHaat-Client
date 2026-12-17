"use client";

import { Ban, Info, LogIn } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/hooks/useLanguage";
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
  const { language, t } = useLanguage();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  const block = getOrderBlock(batch);
  const user = session?.user;

  // The sentence under the reason. Only "below the minimum" needs the numbers of the batch.
  const blockMessage =
    block === "below-minimum"
      ? t.batches.belowMinimum(batch.availableKg, batch.minOrderKg)
      : block && t.batches.blockMessages[block];

  return (
    <aside aria-label={t.batches.panel.label} className="rounded-box border border-base-300 bg-base-100 p-5 sm:p-6 lg:sticky lg:top-24">
      <p className="font-display text-4xl font-semibold text-primary">
        {formatTaka(batch.pricePerKg)}
        <span className="font-sans text-base font-normal text-base-content/70"> {t.batches.panel.perKg}</span>
      </p>
      <p className="mt-1 text-sm text-base-content/75">
        {t.batches.panel.summary(formatKg(batch.minOrderKg, language), formatTaka(batch.deliveryCharge))}
      </p>

      <div className="mt-5 border-t border-base-300 pt-5">
        {block && (
          <div role="status" className="rounded-box bg-base-200 p-5 text-center">
            <Ban className="mx-auto h-8 w-8 text-error" aria-hidden="true" />
            <p className="mt-2 font-display text-2xl font-semibold uppercase tracking-wide text-error">{t.batches.blockLabels[block]}</p>
            <p className="mt-2 text-base-content/80">{blockMessage}</p>
            <Link href="/batches" className="btn btn-outline btn-sm mt-4">
              {t.batches.panel.seeOther}
            </Link>
          </div>
        )}

        {!block && isPending && <div className="skeleton h-64 w-full" role="status" aria-label={t.batches.panel.checkingLogin} />}

        {!block && !isPending && !user && (
          <div className="text-center">
            <h2 className="text-xl font-semibold">{t.batches.panel.loginTitle}</h2>
            <p className="mt-2 text-base-content/75">
              {t.batches.panel.buyerCan(formatKg(batch.minOrderKg, language), formatKg(batch.availableKg, language))}
            </p>
            <Link href={`/login?redirect=${encodeURIComponent(pathname)}`} className="btn btn-primary mt-5 w-full">
              <LogIn className="h-4 w-4" aria-hidden="true" />
              {t.batches.panel.loginToOrder}
            </Link>
            <p className="mt-3 text-sm text-base-content/75">
              {t.auth.newHere}{" "}
              <Link href="/register" className="link link-primary font-medium">
                {t.auth.createAnAccount}
              </Link>
            </p>
          </div>
        )}

        {!block && user && user.role !== "user" && (
          <div role="note" className="rounded-box bg-base-200 p-5">
            <p className="flex items-center gap-2 font-semibold">
              <Info className="h-5 w-5 shrink-0 text-info" aria-hidden="true" />
              {t.batches.panel.onlyBuyers}
            </p>
            <p className="mt-2 text-base-content/80">
              {user.role === "admin" ? t.batches.panel.loggedInAs.admin : t.batches.panel.loggedInAs.operator}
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
