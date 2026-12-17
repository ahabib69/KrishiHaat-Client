"use client";

import { FileDown } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";
import { ApiError, downloadFile } from "@/lib/api";

type InvoiceButtonProps = {
  tranId: string;
  className?: string;
};

// Downloads the PDF invoice of a paid order. The server builds the PDF from the saved order
// and its verified payment, and it only gives it to the buyer of that order.
const InvoiceButton = ({ tranId, className = "btn btn-outline btn-sm" }: InvoiceButtonProps) => {
  const { t } = useLanguage();
  const [isDownloading, setIsDownloading] = useState(false);

  const download = async () => {
    setIsDownloading(true);

    try {
      await downloadFile(`/orders/my/${encodeURIComponent(tranId)}/invoice`, `krishihaat-invoice-${tranId}.pdf`);
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : t.common.invoiceFailed);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <button type="button" className={className} onClick={download} disabled={isDownloading}>
      {isDownloading ? (
        <span className="loading loading-spinner loading-xs" aria-hidden="true" />
      ) : (
        <FileDown className="h-4 w-4" aria-hidden="true" />
      )}
      {t.common.downloadInvoice}
    </button>
  );
};

export default InvoiceButton;
