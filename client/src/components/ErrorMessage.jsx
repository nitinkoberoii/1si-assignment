export default function ErrorMessage({ message }) {
  return (
    <div className="flex justify-center items-center h-[50vh]">
      <p className="text-red-600 font-medium text-lg">{message}</p>
    </div>
  );
}
