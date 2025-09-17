// src/components/layout/PublicLayout.jsx
export default function PublicLayout({ children, center }) {
  return (
    <div
      className={`min-h-screen bg-gray-50 ${
        center ? "flex items-center justify-center" : ""
      }`}
    >
      {children}
    </div>
  );
}
