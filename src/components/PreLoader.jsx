import { useState, useEffect } from "react";

const PreLoader = () => {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setLoading(false), 500);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Gradient spinner */}
      <div className="relative w-16 h-16 mb-6">
        <div
          className="absolute inset-0 rounded-full border-4 border-gray-100"
        />
        <div
          className="absolute inset-0 rounded-full border-4 border-transparent animate-spin"
          style={{
            borderTopColor: "#0057FF",
            borderRightColor: "#0046CC",
          }}
        />
      </div>
      <p className="text-lg font-semibold tracking-wider">
        <span className="text-[#0057FF]">Bagas</span>
        <span className="text-gray-800">kara.</span>
      </p>
    </div>
  );
};

export default PreLoader;
