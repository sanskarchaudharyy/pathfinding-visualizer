import "./Button.css";

function Button({
    children,
    onClick,
    disabled = false,
    variant = "primary",
    type = "button",
}) {
    return (
        <button
            type={type}
            className={`btn btn-${variant}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

export default Button;