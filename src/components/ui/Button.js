import React from "react";

export default function Button({ 
  children, 
  variant = "primary", 
  onClick, 
  type = "button",
  disabled = false,
  fullWidth = false,
  ...props 
}) {
  const variants = {
    primary: {
      backgroundColor: "#3b82f6",
      color: "white",
      hoverBg: "#2563eb",
    },
    success: {
      backgroundColor: "#22c55e",
      color: "white",
      hoverBg: "#16a34a",
    },
    danger: {
      backgroundColor: "#ef4444",
      color: "white",
      hoverBg: "#dc2626",
    },
    secondary: {
      backgroundColor: "#64748b",
      color: "white",
      hoverBg: "#475569",
    },
    outline: {
      backgroundColor: "transparent",
      color: "#3b82f6",
      border: "2px solid #3b82f6",
      hoverBg: "#3b82f6",
      hoverColor: "white",
    },
  };

  const variantStyle = variants[variant] || variants.primary;

  const [isHovered, setIsHovered] = React.useState(false);

  const styles = {
    button: {
      backgroundColor: isHovered && !disabled ? variantStyle.hoverBg : variantStyle.backgroundColor,
      color: isHovered && variantStyle.hoverColor ? variantStyle.hoverColor : variantStyle.color,
      padding: "10px 20px",
      border: variantStyle.border || "none",
      borderRadius: 8,
      cursor: disabled ? "not-allowed" : "pointer",
      fontSize: 14,
      fontWeight: "600",
      transition: "all 0.3s ease",
      opacity: disabled ? 0.6 : 1,
      width: fullWidth ? "100%" : "auto",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      ...props.style,
    },
  };

  return (
    <button
      style={styles.button}
      onClick={onClick}
      type={type}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </button>
  );
}