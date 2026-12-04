"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-4xl font-bold">Something went wrong</h1>
      <p className="max-w-md opacity-70">
        An unexpected error happened. Please try again or go back to the home page.
      </p>
      <div className="flex gap-3">
        <button onClick={() => reset()} className="btn btn-primary">
          Try again
        </button>
        <Link href="/" className="btn btn-outline">
          Go home
        </Link>
      </div>
    </div>
  );
}