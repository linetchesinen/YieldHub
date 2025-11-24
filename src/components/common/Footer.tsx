"use client";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10 text-center">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} AgriConnect. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
