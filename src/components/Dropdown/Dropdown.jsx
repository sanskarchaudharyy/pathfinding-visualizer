import { useEffect, useRef, useState } from "react";

import "./Dropdown.css";

function Dropdown({
    options,
    value,
    onChange,
}) {
    const [isOpen, setIsOpen] = useState(false);

    const dropdownRef = useRef(null);

    function handleToggle() {
        setIsOpen((prev) => !prev);
    }

    function handleSelect(option) {
        onChange(option);
        setIsOpen(false);
    }

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    return (
        <div
            className="dropdown"
            ref={dropdownRef}
        >
            <button
                type="button"
                className="dropdown__button"
                onClick={handleToggle}
            >
                <span>{value.label}</span>

                <span
                    className={`dropdown__arrow ${
                        isOpen ? "open" : ""
                    }`}
                >
                    ▼
                </span>
            </button>

            {isOpen && (
                <div className="dropdown__menu">
                    {options.map((option) => (
                        <div
                            key={option.id}
                            className={`dropdown__item ${
                                option.id === value.id
                                    ? "selected"
                                    : ""
                            }`}
                            onClick={() =>
                                handleSelect(option)
                            }
                        >
                            {option.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dropdown;