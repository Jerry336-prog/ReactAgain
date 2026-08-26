import React from "react";
import { Link } from "react-router-dom";
// import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-mono text-teal-700 mb-3">404</p>
      <h1 className="text-2xl font-semibold text-neutral-900 tracking-tight">
        Page not found
      </h1>
      <p className="text-sm text-neutral-500 mt-2 max-w-xs">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium bg-neutral-900 text-white rounded-md px-4 py-2 hover:bg-neutral-800 transition"
      >
        {/* <ArrowLeft size={14} /> */}
        Back to home
      </Link>
    </div>
  );
}
