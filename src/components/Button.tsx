import React from "react";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  rounded?: boolean; // Prop opcional
}

const Button: React.FC<ButtonProps> = ({ label, onClick, rounded = false }) => {
  const buttonClass = `
    px-4 py-2 
    bg-blue-500 text-white 
    hover:bg-blue-600 
    ${rounded ? "rounded-full" : "rounded-none"}
    focus:outline-none focus:ring-2 focus:ring-blue-300
  `;

  return (
    <button className={buttonClass} onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;
