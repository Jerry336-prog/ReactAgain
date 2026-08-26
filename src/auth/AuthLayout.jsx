import React from "react";

/**
 * Shared shell for auth pages (Login / Register).
 * Keeps spacing, typography and the brand mark identical across both.
 */
export default function AuthLayout({ eyebrow, title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      {/* Brand mark */}
      <div className="pt-10 pb-2 flex justify-center">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-neutral-900 flex items-center justify-center">
            <span className="text-white text-xs font-semibold">A</span>
          </div>
          <span className="text-sm font-medium tracking-tight text-neutral-900">
            Aurelia
          </span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            {eyebrow && (
              <p className="text-[11px] font-medium tracking-widest text-teal-700 uppercase mb-2">
                {eyebrow}
              </p>
            )}
            <h1 className="text-2xl font-semibold text-neutral-900 tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1.5 text-sm text-neutral-500">{subtitle}</p>
            )}
          </div>

          <div className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-7">
            {children}
          </div>

          {footer && (
            <p className="mt-5 text-center text-sm text-neutral-500">{footer}</p>
          )}
        </div>
      </div>
    </div>
  );
}