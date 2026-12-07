export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center mt-6 gap-3">

      {/* Spinner */}
      <div className="relative">
        <div className="w-10 h-10 border-4 border-white/20 border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 blur-md bg-blue-500/20 rounded-full"></div>
      </div>

      {/* Text */}
      <p className="text-sm text-gray-400 tracking-wide">
        {text}
      </p>

    </div>
  );
}