import { ButtonHTMLAttributes, HtmlHTMLAttributes, ReactNode } from "react";

type buttonVariant = 'primary' | 'secondary' | 'danger';
type buttonSize = 'sm' | 'md';

interface buttonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: buttonVariant;
    size?: buttonSize;
}

const variantClasses: Record<buttonVariant, string> = {
    primary:
        'bg-sage hover:bg-sage-hover text-white shadow-btn hover:shadow-btn-hover',
    secondary:
        'bg-surface hover:bg-sage-soft text-ink border border-line hover:border-sage-ring',
    danger:
        'bg-danger-soft hover:bg-danger text-danger hover:text-white border border-danger/20',
};

const sizeclasses: Record<buttonSize, string> = {
    sm: 'px-3 py-1.5 text-xs rounded-control',
    md: 'px-4 py-2 text-sm rounded-control',
};

export default function button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    type = 'button',
    disabled,
    ...props
}: buttonProps) {
    return (
        <button
        type={type}
        disabled={disabled}
        className={[
            'inline-flex items-center justify-center font-medium active:scale-[0.98] transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
            variantClasses[variant],
            sizeclasses[size],
            className,
        ]
            .filter(Boolean)
            .join(' ')}
            {...props}
        >
            {children}
        </button>
    );
}