"use client";

import type { Ref } from "react";
import type { Certificate } from "@/content/site";

/** Full-size view of a certificate. Open it with `ref.current.showModal()`; Esc and focus are handled by the browser. */
export function CertificateDialog({ certificate, ref }: { certificate: Certificate; ref: Ref<HTMLDialogElement> }) {
  const { name, issuer, date, image } = certificate;
  return (
    <dialog
      ref={ref}
      aria-label={name}
      // A press on the dark area around the certificate closes it.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-[#08080aeb]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={`${name}, issued by ${issuer}, ${date}`} loading="lazy" className="mx-auto max-h-[calc(100dvh-140px)] max-w-[94vw] rounded-xl" />
      <div className="mt-4 text-right">
        <button
          onClick={(e) => e.currentTarget.closest("dialog")?.close()}
          className="min-h-11 rounded-full bg-white px-6 font-bold text-coal transition-colors hover:bg-cyan"
        >
          Close
        </button>
      </div>
    </dialog>
  );
}
