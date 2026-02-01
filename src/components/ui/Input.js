import React from "react";

export default function Input({
  label,
  error,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  ...props
}) {
  const styles = {
    container: {
      marginBottom: 20,
    },
    label: {
      display: "block",
      marginBottom: 8,
      fontSize: 14,
      fontWeight: "600",
      color: "#1e293b",
    },
    input: {
      width: "100%",
      padding: "12px 15px",
      fontSize: 14,
      border: error ? "2px solid #ef4444" : "2px solid #e2e8f0",
      borderRadius: 8,
      outline: "none",
      transition: "border-color 0.3s ease",
      boxSizing: "border-box",
    },
    error: {
      color: "#ef4444",
      fontSize: 12,
      marginTop: 5,
    },
    required: {
      color: "#ef4444",
      marginLeft: 4,
    },
  };

  return (
    <div style={styles.container}>
      {label && (
        <label style={styles.label}>
          {label}
          {required && <span style={styles.required}>*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        style={styles.input}
        onFocus={(e) => {
          if (!error) e.target.style.borderColor = "#3b82f6";
        }}
        onBlur={(e) => {
          if (!error) e.target.style.borderColor = "#e2e8f0";
        }}
        {...props}
      />
      {error && <div style={styles.error}>{error}</div>}
    </div>
  );
}