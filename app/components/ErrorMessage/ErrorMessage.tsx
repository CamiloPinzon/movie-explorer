type Props = {
  message: string;
};

export default function ErrorMessage({ message }: Props) {
  return (
    <div role="alert">
      <strong>Error:</strong> {message}
    </div>
  );
}
