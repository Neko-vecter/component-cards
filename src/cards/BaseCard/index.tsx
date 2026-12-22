import "../../styles/index.css";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import styles from "./styles.module.css";

export interface BaseCardProps extends Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "children" | "href"
> {
    icon: ReactNode;
    href: string;
    children?: ReactNode;
}

export function BaseCard({
    icon,
    href,
    target = "_blank",
    rel,
    className,
    children,
    ...anchorProps
}: BaseCardProps) {
    const classes = [styles.card, "group text-card-foreground no-underline", className]
        .filter(Boolean)
        .join(" ");

    return (
        <a
            {...anchorProps}
            className={classes}
            href={href}
            target={target}
            rel={target === "_blank" ? (rel ?? "noreferrer") : rel}
        >
            <div className="shrink-0">{icon}</div>
            <div className="min-w-0 flex-1">{children}</div>
        </a>
    );
}
