type FormErrorMessageProps = {
  message?: string;
};

export default function FormErrorMessage({ message }: FormErrorMessageProps) {
  if (!message) return null;

  return (
    <div className="rounded-button border border-red-200 bg-red-50 px-4 py-3" role="alert">
      <p className="text-sm text-red-600">{message}</p>
    </div>
  );
}
