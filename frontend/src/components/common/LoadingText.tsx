interface LoadingTextProps {
  isLoading: boolean;
  message?: string;
}

export default function LoadingText({ isLoading, message = "Loading data..." }: LoadingTextProps) {
  if (!isLoading) {
    return null;
  }

  return <p className="text-sm text-slate-600">{message}</p>;
}
