import { ReactNode } from 'react';

type FormFieldProps = {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
};

export default function FormField({ label, name, required, error, children }: FormFieldProps) {
  return (
    <div className="mb-5">
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-text-primary">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-sm text-red-500" role="alert" aria-live="polite">
          {error}
        </p>
      )}
    </div>
  );
}
