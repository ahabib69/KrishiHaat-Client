"use client";

import { Lock } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import FormField from "@/components/auth/FormField";
import { useLanguage } from "@/hooks/useLanguage";
import { ApiError, apiFetch } from "@/lib/api";
import { DISTRICTS } from "@/lib/districts";
import { formatKg, formatTaka } from "@/lib/format";
import type { Batch } from "@/types/batch";
import type { Order } from "@/types/order";

type OrderFormValues = {
  quantityKg: number;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
};

type OrderFormProps = {
  batch: Batch;
  // The logged-in buyer. Phone, district and address from the profile are filled in to save typing.
  user: { phone?: string | null; district?: string | null; address?: string | null };
  onStockChange: () => void;
};

// "data" of POST /api/orders
type OrderResult = {
  order: Order;
  gatewayUrl: string;
};

const fieldNames = ["quantityKg", "buyerPhone", "deliveryAddress", "deliveryDistrict"] as const;

// The pre-order form of a buyer.
// Only the batch ID, the quantity and the delivery details are sent. The price, the delivery
// charge and the total are never sent: the server reads them from the database, saves the order
// and answers with the SSLCommerz payment page. The stock changes on the server after the payment is verified.
const OrderForm = ({ batch, user, onStockChange }: OrderFormProps) => {
  const { language, t } = useLanguage();
  const text = t.batches.form;
  const [serverError, setServerError] = useState("");
  const [isRedirecting, setIsRedirecting] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    defaultValues: {
      quantityKg: batch.minOrderKg,
      buyerPhone: user.phone ?? "",
      deliveryAddress: user.address ?? "",
      deliveryDistrict: user.district && DISTRICTS.includes(user.district) ? user.district : "",
    },
  });

  const typedQuantity = useWatch({ control, name: "quantityKg" });
  const quantityKg = Number.isInteger(typedQuantity) && typedQuantity > 0 ? typedQuantity : 0;
  const subtotal = quantityKg * batch.pricePerKg;

  const onSubmit = async (values: OrderFormValues) => {
    setServerError("");

    try {
      const result = await apiFetch<OrderResult>("/orders", {
        method: "POST",
        body: JSON.stringify({
          batchId: batch._id,
          quantityKg: values.quantityKg,
          buyerPhone: values.buyerPhone.trim(),
          deliveryAddress: values.deliveryAddress.trim(),
          deliveryDistrict: values.deliveryDistrict,
        }),
      });

      if (!/^https?:\/\//.test(result.gatewayUrl)) {
        setServerError(text.noGateway);
        return;
      }

      // The button stays disabled while the browser leaves for the payment page
      setIsRedirecting(true);
      toast.success(text.orderCreated);
      window.location.assign(result.gatewayUrl);
    } catch (error) {
      if (!(error instanceof ApiError)) {
        setServerError(text.noConnection);
        return;
      }

      // "Validation failed" comes with the field each message belongs to
      const fieldErrors = error.fieldErrors.filter((fieldError) => {
        return fieldNames.some((name) => name === fieldError.path);
      });

      if (fieldErrors.length > 0) {
        fieldErrors.forEach((fieldError) => {
          setError(fieldError.path as (typeof fieldNames)[number], { message: fieldError.message });
        });
        setServerError(text.fixFields);
        return;
      }

      if (error.status === 401) {
        setServerError(text.loginExpired);
        return;
      }

      setServerError(error.message);

      // Someone else may have ordered in the meantime, so show the stock the server has now
      if (error.status === 400 || error.status === 404) {
        onStockChange();
      }
    }
  };

  const isBusy = isSubmitting || isRedirecting;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <h2 className="text-xl font-semibold">{text.title}</h2>

      <FormField
        label={text.quantity}
        htmlFor="quantityKg"
        error={errors.quantityKg?.message}
        hint={text.quantityHint(formatKg(batch.minOrderKg, language), formatKg(batch.availableKg, language))}
      >
        <input
          id="quantityKg"
          type="number"
          inputMode="numeric"
          min={batch.minOrderKg}
          max={batch.availableKg}
          step={1}
          className={`input w-full ${errors.quantityKg ? "input-error" : ""}`}
          aria-invalid={Boolean(errors.quantityKg)}
          aria-describedby={errors.quantityKg ? "quantityKg-error" : undefined}
          {...register("quantityKg", {
            valueAsNumber: true,
            validate: (value) => {
              if (Number.isNaN(value)) return text.quantityMissing;
              if (!Number.isInteger(value)) return text.quantityWhole;
              if (value < batch.minOrderKg) return text.quantityMin(batch.minOrderKg);
              if (value > batch.availableKg) return text.quantityMax(batch.availableKg);
              return true;
            },
          })}
        />
      </FormField>

      <FormField label={text.phone} htmlFor="buyerPhone" error={errors.buyerPhone?.message}>
        <input
          id="buyerPhone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="01712345678"
          className={`input w-full ${errors.buyerPhone ? "input-error" : ""}`}
          aria-invalid={Boolean(errors.buyerPhone)}
          aria-describedby={errors.buyerPhone ? "buyerPhone-error" : undefined}
          {...register("buyerPhone", {
            required: text.phoneRequired,
            validate: (value) => {
              return /^01[3-9]\d{8}$/.test(value.trim()) || text.phoneInvalid;
            },
          })}
        />
      </FormField>

      <FormField label={text.address} htmlFor="deliveryAddress" error={errors.deliveryAddress?.message}>
        <textarea
          id="deliveryAddress"
          rows={2}
          autoComplete="street-address"
          placeholder={text.addressPlaceholder}
          className={`textarea w-full ${errors.deliveryAddress ? "textarea-error" : ""}`}
          aria-invalid={Boolean(errors.deliveryAddress)}
          aria-describedby={errors.deliveryAddress ? "deliveryAddress-error" : undefined}
          {...register("deliveryAddress", {
            required: text.addressRequired,
            validate: (value) => {
              const length = value.trim().length;

              if (length < 10) return text.addressShort;
              if (length > 200) return text.addressLong;
              return true;
            },
          })}
        />
      </FormField>

      <FormField label={text.district} htmlFor="deliveryDistrict" error={errors.deliveryDistrict?.message}>
        <select
          id="deliveryDistrict"
          className={`select w-full ${errors.deliveryDistrict ? "select-error" : ""}`}
          aria-invalid={Boolean(errors.deliveryDistrict)}
          aria-describedby={errors.deliveryDistrict ? "deliveryDistrict-error" : undefined}
          {...register("deliveryDistrict", { required: text.districtRequired })}
        >
          <option value="">{text.chooseDistrict}</option>
          {DISTRICTS.map((district) => (
            <option key={district} value={district}>
              {t.common.districts[district] ?? district}
            </option>
          ))}
        </select>
      </FormField>

      <div className="rounded-box bg-base-200 p-4">
        <h3 className="font-sans text-sm font-bold uppercase tracking-wide text-base-content/70">{text.estimatedCost}</h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt>
              {formatKg(quantityKg, language)} × {formatTaka(batch.pricePerKg)}
            </dt>
            <dd className="font-medium">{formatTaka(subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>{text.deliveryCharge}</dt>
            <dd className="font-medium">{formatTaka(batch.deliveryCharge)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-base-300 pt-2 text-base font-semibold">
            <dt>{text.estimatedTotal}</dt>
            <dd data-testid="estimated-total">
              {quantityKg > 0 ? formatTaka(subtotal + batch.deliveryCharge) : "—"}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-base-content/70">{text.estimateNote}</p>
      </div>

      {serverError && (
        <div role="alert" className="alert alert-error alert-soft">
          {serverError}
        </div>
      )}

      <button type="submit" disabled={isBusy} className="btn btn-primary w-full">
        {isBusy ? (
          <span className="loading loading-spinner loading-sm" aria-hidden="true" />
        ) : (
          <Lock className="h-4 w-4" aria-hidden="true" />
        )}
        {isRedirecting ? text.openingPayment : isSubmitting ? text.placing : text.submit}
      </button>
      <p className="text-center text-xs text-base-content/70">{text.payNote}</p>
    </form>
  );
};

export default OrderForm;
