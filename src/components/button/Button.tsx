import React from "react";

export interface ButtonProps {
  label: string;
  onClick?: () => void;
}

export const Button = ({ label, onClick }: ButtonProps) => {
  return (
    <button
      style={{
        backgroundColor: "#007bff",
        border: "none",
        color: "white",
        padding: "10px 20px",
        borderRadius: "6px",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      {label}
    </button>
  );
};
