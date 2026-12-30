import { ReactNode } from "react";

interface cardprops {
    children: ReactNode;
    className?: string;
    hoverable?: boolean;
    animated?: boolean;
}

export default function card({
    children,
    className= '',
    hoverable = false,
    animated = true,
}: cardprops) {
    return (
        <div
            className={[
                'bg-surface rounded-card border border-line shadow-card',
                hoverable
                    ? 'hover:shadow-card-hover transition-shadow duration-200'
                    : '',
                animated ? 'animate-fade-up' : '',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
        >
            {children}
        </div>
    );
}