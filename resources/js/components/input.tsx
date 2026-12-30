import { InputHTMLAttributes } from "react";

interface inputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    containerClassName?: string;
}

export default function input({
    label,
    error,
    id,
    containerClassName = '',
    className = '',
    ...props
}: inputProps) {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className={containerClassName}>
            <label
                htmlFor={inputId}
                className='block text-sm font-medium text-ink mb-1'>
                    {label}
            </label>
            <input
            id={inputId}
            className={[
                'w-full rounded-control border bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/70 outline-none transition duration-150',
                    error
                        ? 'border-danger focus:ring-2 focus:ring-danger/20'
                        : 'border-line focus:border-sage focus:ring-2 focus:ring-sage-ring/60',
                    className,
                ]
                    .filter(Boolean)
                    .join(' ')}
                {...props}
            />
            {error && (
                <p className="text-ts text-danger mt-1 animate-pop">{error}</p>
            )}
        </div>
    );
}