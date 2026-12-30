import { ReactNode } from "react";

type badgeTone = 'sage' | 'neutral';

interface badgeProps {
    children: ReactNode;
    tone?: badgeTone;
    className?: string;
}

const toneclasses: Record<badgeTone, string> = {
    sage:'bg-sage-soft text-sage border-sage-ring',
    neutral:'bg-canvas text-muted border-line',
};

export default function badge({
    children,
    tone = 'sage',
    className = '',
}: badgeProps) {
    return (
        <span
        className={[
            'inline-flex items-center rounded-pill border px-2.5 py-0.5 text-xs font-mono animate-pop',
            toneclasses[tone],
            className,
        ]
        .filter(Boolean)
        .join('')}>
            {children}
        </span>
    );
}