"use client";

import React, { useEffect } from "react";
import NotFound from "./not-found";

export default function ErrorBoundary({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled Application Error:", error);
  }, [error]);

  return <NotFound />;
}
