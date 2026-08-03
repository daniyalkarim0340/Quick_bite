import React from "react";

const isWhitespaceOnlyString = (value) => typeof value === "string" && value.trim() === "";

const Button = React.forwardRef(
  (
    {
      text,
      img,
      btnclass,
      imgclass,
      textclass,
      className,
      loading,
      isLoading,
      disabled,
      type,
      ariaLabel,
      children,
      onClick,
      ...rest
    },
    ref
  ) => {
    const resolvedLoading = Boolean(isLoading ?? loading);
    const resolvedDisabled = Boolean(disabled ?? resolvedLoading);

    const resolvedClassName = [
      "relative overflow-hidden transition-all duration-200", // Added relative and transition
      "cursor-pointer",
      resolvedDisabled ? "cursor-not-allowed" : "",
      btnclass,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const normalizedChildren = React.Children.toArray(children).filter((child) => !isWhitespaceOnlyString(child));

    const contentParts = [];
    if (img) {
      contentParts.push(
        <img key="img" src={img} alt="" aria-hidden="true" className={imgclass} />
      );
    }
    if (text != null && text !== false) {
      contentParts.push(
        <span key="text" className={textclass}>
          {text}
        </span>
      );
    }
    if (normalizedChildren.length) {
      contentParts.push(...normalizedChildren);
    }

    const renderedContent = (
      <>
        {resolvedLoading && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <span
              aria-hidden="true"
              className="h-5 w-5 animate-spin rounded-full border-2 border-current border-b-transparent"
            />
          </div>
        )}
        <span
          className={`inline-flex items-center justify-center gap-2 transition-all duration-200 ${
            resolvedLoading ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
        >
          {contentParts}
        </span>
      </>
    );

    return (
      <button
        ref={ref}
        type={type}
        className={resolvedClassName}
        onClick={onClick}
        disabled={resolvedDisabled}
        aria-label={ariaLabel}
        aria-busy={resolvedLoading || undefined}
        {...rest}
      >
        {renderedContent}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
