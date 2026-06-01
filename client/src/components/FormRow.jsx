import React from "react";

export function FormRow({ label, children }) {
  return (
    <label className="form-row">
      <span>{label}</span>
      {children}
    </label>
  );
}