import React from "react";

// Wrapper
export function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white shadow rounded-xl border border-gray-200 p-4 ${className}`}
    >
      {children}
    </div>
  );
}

// Header
export function CardHeader({ children, className = "" }) {
  return (
    <div className={`border-b pb-2 mb-3 ${className}`}>
      <h3 className="text-lg font-semibold">{children}</h3>
    </div>
  );
}

// Content
export function CardContent({ children, className = "" }) {
  return <div className={`space-y-2 ${className}`}>{children}</div>;
}

// Footer
export function CardFooter({ children, className = "" }) {
  return <div className={`pt-2 mt-3 border-t ${className}`}>{children}</div>;
}
