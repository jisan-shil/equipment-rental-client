export default function Loader({ fullScreen = true }) {
  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? "min-h-[60vh]" : "py-10"
      }`}
    >
      <span className="loading loading-spinner loading-lg text-primary"></span>
    </div>
  );
}