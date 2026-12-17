"use client";

import { Lock } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import FormField from "@/components/auth/FormField";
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
        setServerError("The payment page could not be opened. Please try again.");
        return;
      }

      // The button stays disabled while the browser leaves for the payment page
      setIsRedirecting(true);
      toast.success("Order created. Taking you to the payment page...");
      window.location.assign(result.gatewayUrl);
    } catch (error) {
      if (!(error instanceof ApiError)) {
        setServerError("Could not reach KrishiHaat. Please check your internet connection and try again.");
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
        setServerError("Please correct the marked fields and try again.");
        return;
      }

      if (error.status === 401) {
        setServerError("Your login has expired. Please log in again to place this order.");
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
      <h2 className="text-xl font-semibold">Pre-order this batch</h2>

      <FormField
        label="Quantity (kg)"
        htmlFor="quantityKg"
        error={errors.quantityKg?.message}
        hint={`Whole kilograms, from ${formatKg(batch.minOrderKg)} to ${formatKg(batch.availableKg)}`}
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
              if (Number.isNaN(value)) return "Enter how many kilograms you want";
              if (!Number.isInteger(value)) return "Quantity must be a whole number of kilograms";
              if (value < batch.minOrderKg) return `The minimum order for this batch is ${batch.minOrderKg} kg`;
              if (value > batch.availableKg) return `Only ${batch.availableKg} kg is left in this batch`;
              return true;
            },
          })}
        />
      </FormField>

      <FormField label="Mobile number" htmlFor="buyerPhone" error={errors.buyerPhone?.message}>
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
            required: "Mobile number is required",
            validate: (value) => {
              return /^01[3-9]\d{8}$/.test(value.trim()) || "Enter a valid Bangladeshi mobile number, like 01712345678";
            },
          })}
        />
      </FormField>

      <FormField label="Delivery address" htmlFor="deliveryAddress" error={errors.deliveryAddress?.message}>
        <textarea
          id="deliveryAddress"
          rows={2}
          autoComplete="street-address"
          placeholder="House, road, area"
          className={`textarea w-full ${errors.deliveryAddress ? "textarea-error" : ""}`}
          aria-invalid={Boolean(errors.deliveryAddress)}
          aria-describedby={errors.deliveryAddress ? "deliveryAddress-error" : undefined}
          {...register("deliveryAddress", {
            required: "Delivery address is required",
            validate: (value) => {
              const length = value.trim().length;

              if (length < 10) return "Please write the full address (at least 10 characters)";
              if (length > 200) return "The address can be at most 200 characters";
              return true;
            },
          })}
        />
      </FormField>

      <FormField label="Delivery district" htmlFor="deliveryDistrict" error={errors.deliveryDistrict?.message}>
        <select
          id="deliveryDistrict"
          className={`select w-full ${errors.deliveryDistrict ? "select-error" : ""}`}
          aria-invalid={Boolean(errors.deliveryDistrict)}
          aria-describedby={errors.deliveryDistrict ? "deliveryDistrict-error" : undefined}
          {...register("deliveryDistrict", { required: "Choose the district for delivery" })}
        >
          <option value="">Choose a district</option>
          {DISTRICTS.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>
      </FormField>

      <div className="rounded-box bg-base-200 p-4">
        <h3 className="font-sans text-sm font-bold uppercase tracking-wide text-base-content/70">Estimated cost</h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt>
              {formatKg(quantityKg)} × {formatTaka(batch.pricePerKg)}
            </dt>
            <dd className="font-medium">{formatTaka(subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>Delivery charge</dt>
            <dd className="font-medium">{formatTaka(batch.deliveryCharge)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-base-300 pt-2 text-base font-semibold">
            <dt>Estimated total</dt>
            <dd data-testid="estimated-total">
              {quantityKg > 0 ? formatTaka(subtotal + batch.deliveryCharge) : "—"}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-base-content/70">
          This is an estimate. The amount you pay is calculated by KrishiHaat from the current price when the order is
          placed, and shown on the payment page.
        </p>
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
        {isRedirecting ? "Opening the payment page..." : isSubmitting ? "Placing your order..." : "Place order and pay"}
      </button>
      <p className="text-center text-xs text-base-content/70">
        You pay on the SSLCommerz payment page. Your kilograms are reserved once the payment is verified.
      </p>
    </form>
  );
};

export default OrderForm;
