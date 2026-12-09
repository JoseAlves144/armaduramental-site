import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/ui/cn";

/**
 * Campos de formulário. Equivalentes no app: AmTextField, AmSwitch.
 *
 * `Field` liga rótulo, dica e erro ao campo por id (aria-describedby / aria-invalid). Erros ficam numa região
 * `aria-live` para serem anunciados. Fonte de 16 px nos campos: evita o zoom automático do iPhone.
 */
interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: (control: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
}

export function Field({ id, label, hint, error, className, children }: FieldProps) {
  const hintId = hint ? `${id}-dica` : undefined;
  const errorId = `${id}-erro`;
  const describedBy = [hintId, error ? errorId : undefined].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint ? (
        <p id={hintId} className="text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
      <p id={errorId} aria-live="polite" className="min-h-0 text-sm text-danger empty:hidden">
        {error ?? ""}
      </p>
    </div>
  );
}

const control =
  "w-full rounded-sm border bg-surface px-4 text-base text-ink placeholder:text-ink-muted/80 transition-colors duration-hover ease-forge focus-visible:border-accent disabled:opacity-50";

type InputProps = Omit<ComponentPropsWithoutRef<"input">, "className"> & { invalid?: boolean; className?: string };

export function Input({ invalid, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(control, "min-h-12", invalid ? "border-danger" : "border-line", className)}
      {...props}
    />
  );
}

type TextareaProps = Omit<ComponentPropsWithoutRef<"textarea">, "className"> & {
  invalid?: boolean;
  className?: string;
};

export function Textarea({ invalid, className, ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={cn(control, "min-h-32 py-3", invalid ? "border-danger" : "border-line", className)}
      {...props}
    />
  );
}

type SelectProps = Omit<ComponentPropsWithoutRef<"select">, "className"> & { invalid?: boolean; className?: string };

/** Lista de opções nativa (acessível e sem JavaScript). */
export function Select({ invalid, className, ...props }: SelectProps) {
  return (
    <select
      aria-invalid={invalid || undefined}
      className={cn(control, "min-h-12", invalid ? "border-danger" : "border-line", className)}
      {...props}
    />
  );
}

/** Caixa de consentimento (LGPD): o texto completo fica no rótulo, clicável. */
export function Checkbox({
  id,
  children,
  className,
  ...props
}: Omit<ComponentPropsWithoutRef<"input">, "type" | "className"> & {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <input id={id} type="checkbox" className="mt-1 size-5 shrink-0 accent-accent" {...props} />
      <label htmlFor={id} className="text-sm text-ink-muted">
        {children}
      </label>
    </div>
  );
}
