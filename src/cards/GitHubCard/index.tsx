import { GitFork } from "lucide-react";
import { BaseCard, type BaseCardProps } from "../BaseCard/index.js";

export interface GitHubCardProps extends Omit<BaseCardProps, "href" | "icon" | "children"> {
    /** Repository in owner/repo format. */
    repo: string;
    /** Optional short description shown below the repository name. */
    description?: string;
}

function GitHubCardContent({ repo, description }: GitHubCardProps) {
    return (
        <>
            <span className="block truncate text-sm font-medium leading-5">
                {repo}
            </span>
            {description && (
                <span className="mt-1 block line-clamp-2 text-sm leading-5 text-card-muted">
                    {description}
                </span>
            )}
        </>
    );
}

export function GitHubCard({ repo, description, ...props }: GitHubCardProps) {
    const repository = repo.trim();
    const path = repository.split("/").map(encodeURIComponent).join("/");

    return (
        <BaseCard
            {...props}
            href={`https://github.com/${path}`}
            icon={<GitFork aria-hidden="true" />}
        >
            <GitHubCardContent repo={repository} description={description} />
        </BaseCard>
    );
}
