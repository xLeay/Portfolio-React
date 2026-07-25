import React from "react";
import Icon from '../Icons';
import styles from './Button.module.css';

type ButtonVariant = "primary" | "secondary" | "nav" | "navSelected";
type ButtonSize = "small" | "default" | "navigation" | "large";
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

    const sizeButtonStyles = {
        small: "regular",
        default: "regular",
        navigation: "medium",
        large: "bold",
    } as const;

    const weight = sizeButtonStyles[size];

    const iconSizeValue =
        size === "small" ? 16 :
            size === "default" ? 24 :
                size === "navigation" ? 24 :
                    size === "large" ? 48
                        : iconSize;

    const iconColorValue =
        iconColor ??
        (variant === "primary" ? "#FFFFFF" :
            variant === "secondary" ? "#111111" :
                variant === "nav" ? "#111111" :
                    variant === "navSelected" ? "var(--primary)" :
                        undefined);


    // console.log({
    //     variant,
    //     size,
    //     weight,
    //     styles
    // });
    return (
        <button
            className={`${styles[variant]} ${styles[size]} ${weight}`}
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