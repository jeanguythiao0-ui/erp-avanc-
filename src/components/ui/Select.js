import React from "react";

export default function Select({
  label,
  error,
  placeholder = "-- Sélectionner --",
  value,
  onChange,
  options = [],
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
    select: {
      width: "100%",
      padding: "12px 15px",
      fontSize: 14,
      border: error ? "2px solid #ef4444" : "2px solid #e2e8f0",
      borderRadius: 8,
      outline: "none",
      transition: "border-color 0.3s ease",
      boxSizing: "border-box",
      backgroundColor: "white",
      cursor: "pointer",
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
      <select
        value={value}
        onChange={onChange}
        required={required}
        style={styles.select}
        onFocus={(e) => {
          if (!error) e.target.style.borderColor = "#3b82f6";
        }}
        onBlur={(e) => {
          if (!error) e.target.style.borderColor = "#e2e8f0";
        }}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <div style={styles.error}>{error}</div>}
    </div>
  );
}