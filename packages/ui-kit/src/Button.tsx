import React from "react";

export interface ButtonProps {
  label?: string;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({ label = "Click", onClick }) => {
  return (
    <button
      style={{ padding: "8px 16px", border: "1px solid #333", borderRadius: 4 }}
      onClick={onClick}
    >
      {label}
    </button>
  );
};
