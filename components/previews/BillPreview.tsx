"use client";

import { motion } from "framer-motion";

const rows = [
  { item: "Basmati rice, 25 kg", qty: "12", amount: "₹21,600" },
  { item: "Sunflower oil, 1 L", qty: "48", amount: "₹7,440", flag: "Overcharged" },
  { item: "Toor dal, 1 kg", qty: "60", amount: "₹9,300" },
  { item: "Tea, 500 g", qty: "30", amount: "₹7,200", flag: "Short supply" },
  { item: "GST at 12%", qty: "", amount: "₹5,465", flag: "Wrong rate" },
];

/** A bill under a reading light, with problems stamped as they are found. */
export function BillPreview() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="relative w-full max-w-[440px] -rotate-3 border border-white/25 bg-coal px-5 pb-6 pt-5 shadow-[18px_26px_0_#ff8a3d] sm:px-7">
        <div className="flex items-baseline justify-between border-b-2 border-white pb-2">
          <b className="display text-xl">Sample bill</b>
          <span className="text-sm">No. 1042</span>
        </div>
        <ul>
          {rows.map(({ item, qty, amount, flag }, i) => (
            <li key={item} className="relative grid grid-cols-[minmax(0,1fr)_2rem_4.5rem] gap-2 border-b border-white/15 py-2.5 text-[15px] leading-tight">
              {flag && (
                <motion.span
                  className="absolute inset-y-1 -inset-x-2 origin-left bg-ember/25"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.3, duration: 0.4 }}
                />
              )}
              <span className="relative">
                {item}
                {flag && (
                  <motion.b
                    className="ml-2 inline-block rounded bg-ember px-1.5 py-0.5 text-[13px] text-coal"
                    initial={{ opacity: 0, scale: 1.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.8 + i * 0.3 }}
                  >
                    {flag}
                  </motion.b>
                )}
              </span>
              <span className="relative text-right tabular-nums">{qty}</span>
              <span className="relative text-right tabular-nums">{amount}</span>
            </li>
          ))}
        </ul>
        <span aria-hidden className="absolute inset-x-0 top-12 h-1 animate-[scan_5s_ease-in-out_infinite] bg-cyan shadow-[0_0_24px_6px_#35e0ff]" />
      </div>
    </div>
  );
}
