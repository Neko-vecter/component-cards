import { BoxDashed } from "lucide-react";
import { BaseCard, type BaseCardProps } from "../BaseCard/index.js";

export interface Model3DCardProps extends Omit<BaseCardProps, "href" | "icon" | "children"> {
    /** Model format, such as STEP, STL, or 3MF. */
    fileType: string;
    /** Direct URL to the model file. */
    fileUrl: string;
    /** Name shown on the card. */
    fileName: string;
}

function Model3DCardContent({ fileType, fileName }: Pick<Model3DCardProps, "fileType" | "fileName">) {
    return (
        <>
            <span className="block text-sm font-medium leading-5">
                {fileType.trim().toUpperCase()} File
            </span>
            <span className="mt-1 block truncate text-sm leading-5 text-card-muted">
                {fileName}
            </span>
        </>
    );
}

export function Model3DCard({ fileType, fileUrl, fileName, ...props }: Model3DCardProps) {
    return (
        <BaseCard {...props} href={fileUrl} icon={<BoxDashed aria-hidden="true" />}>
            <Model3DCardContent fileType={fileType} fileName={fileName} />
        </BaseCard>
    );
}
