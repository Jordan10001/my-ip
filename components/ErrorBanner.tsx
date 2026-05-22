"use client";

import React from "react";

interface ErrorBannerProps {
  message: string;
}

export default function ErrorBanner({ message }: ErrorBannerProps) {
  if (!message) return null;

  return (
    <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-900 text-xs font-mono flex items-center gap-3">
      <span className="p-1 px-2 bg-red-950 text-white rounded font-bold">Error</span>
      <p className="flex-1">Could not lookup details for current query. Reason: {message}</p>
    </div>
  );
}
