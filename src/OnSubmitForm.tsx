'use client';

import React from 'react';
import { useOnSubmit } from './useOnSubmit.js';

export interface OnSubmitFormProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  /** The form ID from your onsubmit.dev dashboard */
  formId: string;
  /**
   * Override the default API endpoint.
   * @default "https://onsubmit.dev/f"
   */
  endpoint?: string;
  /** Message to show in place of the form after successful submission */
  successMessage?: string;
  onSuccess?: (data: unknown) => void;
  onError?: (error: unknown) => void;
  /**
   * Called when the API response includes a redirect URL.
   * Useful for Next.js App Router — pass `router.push` from `useRouter`.
   * Falls back to `window.location.href` if omitted.
   *
   * @example
   * import { useRouter } from 'next/navigation';
   * const router = useRouter();
   * <OnSubmitForm onRedirect={router.push} ... />
   */
  onRedirect?: (url: string) => void;
  children: React.ReactNode;
}

export function OnSubmitForm({
  formId,
  endpoint,
  successMessage,
  onSuccess,
  onError,
  onRedirect,
  children,
  ...formProps
}: OnSubmitFormProps) {
  const { handleSubmit, isLoading, isSuccess, error } = useOnSubmit({
    formId,
    endpoint,
    onSuccess,
    onError,
    onRedirect,
  });

  if (isSuccess && successMessage) {
    return <p className="onsubmit-success">{successMessage}</p>;
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={isLoading || undefined} {...formProps}>
      {children}
      {error && (
        <p className="onsubmit-error-message" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
