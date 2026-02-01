import React from "react";

export default function Textarea({
  label,
  error,
  placeholder,
  value,
  onChange,
  rows = 4,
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
    textarea: {
      width: "100%",
      padding: "12px 15px",
      fontSize: 14,
      border: error ? "2px solid #ef4444" : "2px solid #e2e8f0",
      borderRadius: 8,
      outline: "none",
      transition: "border-color 0.3s ease",
      boxSizing: "border-box",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      resize: "vertical",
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
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        style={styles.textarea}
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