import React from "react";

export interface InputProps {
  value: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}

export const Input = ({
  value,
  placeholder,
  onChange,
  type = "text",
}: InputProps) => {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      style={{
        padding: "10px 15px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        outline: "none",
        fontSize: "16px",
      }}
    />
  );
};
