import React from "react";
import '/src/styles/button.css';
import Icon from '../Icons'

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "small" | "default" | "large";
type IconPosition = "left" | "right";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    onClick?: () => void;
    label?: string;
    icon?: string;
    iconColor?: string;
    iconSize?: number;
    iconPosition?: IconPosition;
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
    onClick,
    label,
    icon,
    iconColor,
    iconSize,
    iconPosition = "right",
    variant = "secondary",
    size = "default",
    disabled = false,
    ...props
}) => {
    const isDisabled = disabled;

    const noTextStyle =
        !label ? { padding: "4px" } : {};

    const sizeButtonStyles =
        size === "small" ? "regular" :
        size === "default" ? "regular" :
        size === "large" ? "bold"
        : "";

    const iconSizeValue =
        size === "small" ? 16 :
        size === "default" ? 24 :
        size === "large" ? 48
        : iconSize;

    const iconColorValue = 
        variant === "primary" ? "#FFFFFF" : 
        variant === "secondary" ? "#111111"
        : iconColor;

    return (
        <button
            className={`button ${variant} ${size} ${sizeButtonStyles}`}
            disabled={isDisabled}
            style={{
                flexDirection: iconPosition === "right" ? "row" : "row-reverse",
                ...noTextStyle
            }}
            onClick={onClick}
            {...props}
        >
            {label}
            {icon && <Icon name={icon as any} size={iconSizeValue} color={iconColorValue} />}
        </button>
    );
};

export default Button;