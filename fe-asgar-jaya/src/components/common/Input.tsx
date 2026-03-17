import React, { InputHTMLAttributes, SelectHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    className = '',
    id,
    ...props
}) => {
    const inputId = id || `input-${label?.toLowerCase().replace(/\s/g, '-')}`;

    return (
        <div className="space-y-2">
            {label && (
                <label
                    htmlFor={inputId}
                    className="text-xs font-bold text-asgar-carbon/60 uppercase tracking-wider"
                >
                    {label}
                </label>
            )}
            <input
                id={inputId}
                className={`w-full bg-white border-2 border-asgar-light rounded-xl px-4 py-3 text-asgar-carbon placeholder:text-asgar-light/50 focus:border-asgar-primary focus:ring-2 focus:ring-asgar-primary/20 outline-none transition-all ${error ? 'border-red-500' : ''} ${className}`}
                aria-invalid={!!error}
                aria-describedby={error ? `${inputId}-error` : undefined}
                {...props}
            />
            {error && (
                <p id={`${inputId}-error`} className="text-xs text-red-500 font-semibold" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: { value: string; label: string }[];
}

export const Select: React.FC<SelectProps> = ({
    label,
    error,
    options,
    className = '',
    id,
    ...props
}) => {
    const selectId = id || `select-${label?.toLowerCase().replace(/\s/g, '-')}`;

    return (
        <div className="space-y-2">
            {label && (
                <label
                    htmlFor={selectId}
                    className="text-xs font-bold text-asgar-carbon/60 uppercase tracking-wider"
                >
                    {label}
                </label>
            )}
            <select
                id={selectId}
                className={`w-full bg-white border-2 border-asgar-light rounded-xl px-4 py-3 text-asgar-carbon focus:border-asgar-primary focus:ring-2 focus:ring-asgar-primary/20 outline-none transition-all ${error ? 'border-red-500' : ''} ${className}`}
                aria-invalid={!!error}
                aria-describedby={error ? `${selectId}-error` : undefined}
                {...props}
            >
                {options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <p id={`${selectId}-error`} className="text-xs text-red-500 font-semibold" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};
