import React, { forwardRef } from 'react';

/**
 * Reusable Premium Input Component
 * 
 * Supports:
 * - Label with required indicator
 * - Left icon
 * - Error message with animation placeholder
 * - Full styling customization via className and inputClassName
 * - forwardRef for react-hook-form integration
 */
const Input = forwardRef(({
    label,
    error,
    icon: Icon,
    endAdornment,
    className = '',
    inputClassName = '',
    required = false,
    id,
    type = 'text',
    ...props
}, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
        <div className={`w-full flex flex-col gap-1.5 ${className}`}>
            {label && (
                <label 
                    htmlFor={inputId}
                    className="text-sm font-bold text-gray-700 ml-1 transition-colors group-focus-within:text-orange-500"
                >
                    {label} {required && <span className="text-red-500 ml-0.5">*</span>}
                </label>
            )}
            
            <div className="relative group/input flex items-center">
                {Icon && (
                    <div className="absolute left-4 z-10 text-gray-400 group-focus-within/input:text-orange-500 transition-all duration-300">
                        <Icon size={18} />
                    </div>
                )}
                
                <input
                    ref={ref}
                    id={inputId}
                    type={type}
                    required={required}
                    className={`
                        w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-3.5 outline-none 
                        focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 focus:bg-white
                        transition-all duration-300 text-sm shadow-sm placeholder:text-gray-400/70
                        hover:border-gray-300
                        ${Icon ? 'pl-11' : 'pl-5'}
                        ${endAdornment ? 'pr-14' : 'pr-5'}
                        ${error ? 'border-red-500/50 focus:ring-red-500/10 focus:border-red-500' : ''}
                        ${inputClassName}
                    `}
                    {...props}
                />

                {endAdornment && (
                    <div className="absolute right-2 flex items-center justify-center z-10">
                        {endAdornment}
                    </div>
                )}
                
            </div>

            {error && (
                <div className="flex items-center gap-1.5 ml-1 animate-in fade-in slide-in-from-top-1 duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                    <p className="text-xs text-red-500 font-semibold italic">
                        {error?.message ?? error}
                    </p>
                </div>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
