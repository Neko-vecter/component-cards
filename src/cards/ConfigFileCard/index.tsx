import { FileCog } from "lucide-react";
import { BaseCard } from "../BaseCard/index.js";

export interface ConfigFileCardProps {
    /** Direct URL to the configuration file. */
    fileUrl: string;
    /** Name shown on the card. */
    fileName: string;
}

export function ConfigFileCard({ fileUrl, fileName }: ConfigFileCardProps) {
    return (
        <BaseCard href={fileUrl} icon={<FileCog aria-hidden="true" />}>
            <span className="block text-sm font-medium leading-5">
                Configuration File
            </span>
            <span className="mt-1 block truncate text-sm leading-5 text-card-muted">
                {fileName}
            </span>
        </BaseCard>
    );
}
