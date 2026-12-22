import { CircuitBoard } from "lucide-react";
import { BaseCard, type BaseCardProps } from "../BaseCard/index.js";

export interface SchematicCardProps extends Omit<BaseCardProps, "href" | "icon" | "children"> {
    /** Direct URL to the schematic file. */
    fileUrl: string;
    /** Name shown on the card. */
    fileName: string;
}

export function SchematicCard({ fileUrl, fileName, ...props }: SchematicCardProps) {
    return (
        <BaseCard {...props} href={fileUrl} icon={<CircuitBoard aria-hidden="true" />}>
            <span className="block text-sm font-medium leading-5">
                Schematic File
            </span>
            <span className="mt-1 block truncate text-sm leading-5 text-card-muted">
                {fileName}
            </span>
        </BaseCard>
    );
}
