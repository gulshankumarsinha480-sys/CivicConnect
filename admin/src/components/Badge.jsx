export function Badge({ children, variant = "default" }) {
  const styles = {
    default: "bg-gray-200 text-gray-700",
    secondary: "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm ${styles[variant] || styles.default}`}
    >
      {children}
    </span>
  );
}
