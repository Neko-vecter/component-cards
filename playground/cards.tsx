import type { ReactNode } from "react";
import {
    BaseCard,
    ConfigFileCard,
    GitHubCard,
    Model3DCard,
    SchematicCard,
    type BaseCardProps,
    type ConfigFileCardProps,
    type GitHubCardProps,
    type Model3DCardProps,
    type SchematicCardProps,
} from "../src";
import { GitFork } from "lucide-react";

export type LinkTarget = "_blank" | "_self";

interface CardFieldOptions {
    label: string;
    defaultValue: string;
    control?: "text" | "url" | "textarea";
}

interface CardField extends CardFieldOptions {
    name: string;
}

type CardFields<Props> = {
    [Name in keyof Props]-?: string extends Props[Name]
        ? CardFieldOptions
        : never;
};

interface CardConfig<Fields> {
    id: string;
    label: string;
    fields: Fields;
    supportsLinkTarget?: boolean;
    render: (
        value: (name: keyof Fields & string) => string,
        target: LinkTarget,
    ) => ReactNode;
}

export interface PlaygroundCard {
    id: string;
    label: string;
    fields: readonly CardField[];
    supportsLinkTarget?: boolean;
    render: (
        values: Readonly<Partial<Record<string, string>>>,
        target: LinkTarget,
    ) => ReactNode;
}

function defineCard<Fields extends Record<string, CardFieldOptions>>(
    config: CardConfig<Fields>,
): PlaygroundCard {
    return {
        ...config,
        fields: Object.entries(config.fields).map(([name, field]) => ({
            name,
            ...field,
        })),
        render: (values, target) =>
            config.render(
                (name) => values[name] ?? config.fields[name].defaultValue,
                target,
            ),
    };
}

export const cards = [
    defineCard({
        id: "config-file",
        label: "Config File",
        fields: {
            fileUrl: {
                label: "File URL",
                defaultValue: "https://example.com/config.json",
                control: "url",
            },
            fileName: { label: "File name", defaultValue: "config.json" },
        } satisfies CardFields<
            Pick<ConfigFileCardProps, "fileUrl" | "fileName">
        >,
        render: (value) => (
            <ConfigFileCard
                fileUrl={value("fileUrl") || "#"}
                fileName={value("fileName")}
            />
        ),
    }),
    defineCard({
        id: "schematic",
        label: "Schematic",
        fields: {
            fileUrl: {
                label: "File URL",
                defaultValue: "https://example.com/schematic.pdf",
                control: "url",
            },
            fileName: { label: "File name", defaultValue: "schematic.pdf" },
        } satisfies CardFields<
            Pick<SchematicCardProps, "fileUrl" | "fileName">
        >,
        render: (value) => (
            <SchematicCard
                fileUrl={value("fileUrl") || "#"}
                fileName={value("fileName")}
            />
        ),
    }),
    defineCard({
        id: "model-3d",
        label: "3D Model",
        fields: {
            fileType: { label: "File type", defaultValue: "STL" },
            fileUrl: {
                label: "File URL",
                defaultValue: "https://example.com/model.stl",
                control: "url",
            },
            fileName: { label: "File name", defaultValue: "model.stl" },
        } satisfies CardFields<
            Pick<Model3DCardProps, "fileType" | "fileUrl" | "fileName">
        >,
        render: (value) => (
            <Model3DCard
                fileType={value("fileType")}
                fileUrl={value("fileUrl") || "#"}
                fileName={value("fileName")}
            />
        ),
    }),
    defineCard({
        id: "github",
        label: "GitHub",
        fields: {
            repo: {
                label: "Repository (owner/repo)",
                defaultValue: "Neko-vecter/meow-comment",
            },
            description: {
                label: "Description",
                defaultValue: "Simple comment component",
                control: "textarea",
            },
        } satisfies CardFields<Pick<GitHubCardProps, "repo" | "description">>,
        render: (value) => (
            <GitHubCard
                repo={value("repo").trim() || "owner/repository"}
                description={value("description")}
            />
        ),
    }),
    defineCard({
        id: "base",
        label: "BaseCard",
        supportsLinkTarget: true,
        fields: {
            children: {
                label: "Content",
                defaultValue: "Card content",
                control: "textarea",
            },
            href: {
                label: "Link URL",
                defaultValue: "",
                control: "url",
            },
        } satisfies CardFields<Pick<BaseCardProps, "children" | "href">>,
        render: (value, target) => (
            <BaseCard
                href={value("href") || "#"}
                target={target}
                icon={<GitFork />}
            >
                {value("children")}
            </BaseCard>
        ),
    }),
] as const;
