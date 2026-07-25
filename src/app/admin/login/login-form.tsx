// The sign-in form. Client component because it handles typing, submitting,
// and showing an error message without a full page reload.
"use client";

import { useState, type SyntheticEvent } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { inputClassName, primaryButtonClassName } from "@/components/forms/styles";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser's default form submit/reload
    setIsSubmitting(true);
    setError(null);

    // Hand the email/password to Auth.js. redirect:false means "don't navigate
    // for me — just tell me if it worked" so we can show our own error.
    const formData = new FormData(event.currentTarget);
    const result = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });

    setIsSubmitting(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }

    // Success: go to the dashboard and refresh so it sees the new session.
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={inputClassName}
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClassName}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-club-orange-dark">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`${primaryButtonClassName} disabled:opacity-60`}
      >
        {isSubmitting ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
