import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

export function getInputClasses(hasError: boolean): string {
  return `w-full rounded-[8px] border bg-[var(--bg-page)] px-3.5 py-2.5 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-[border-color,background-color] duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25 ${
    hasError
      ? "border-[var(--negative)] focus:border-[var(--negative)]"
      : "border-[var(--border-strong)] focus:border-[var(--accent)]"
  }`;
}

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  children,
}: FormFieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="text-[14px] font-medium text-[var(--text-primary)]"
        >
          {label}
          {required && (
            <span className="ml-1 text-[var(--accent)]" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {hint && (
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {hint}
          </span>
        )}
      </div>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[var(--negative)]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

interface FormErrorBannerProps {
  message: string;
}

export function FormErrorBanner({ message }: FormErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-[10px] border border-[var(--negative)]/30 bg-[var(--negative-soft)] px-4 py-3 text-[14px] text-[var(--negative)]"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
