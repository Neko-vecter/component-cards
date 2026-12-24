import { useEffect, useState } from "react";
import { cards, type LinkTarget, type PlaygroundCard } from "./cards";

type Theme = "system" | "light" | "dark";
type CardValues = Parameters<PlaygroundCard["render"]>[0];

interface CardContentProps extends Pick<PlaygroundCard, "fields"> {
    values: CardValues;
    onChange: (name: string, value: string) => void;
}

function CardContent({ fields, values, onChange }: CardContentProps) {
    return (
        <section className="section">
            <h2>Card Content</h2>
            <div className="fields">
                {fields.map(({ name, label, control, defaultValue }) => {
                    const value = values[name] ?? defaultValue;

                    return (
                        <label key={name}>
                            <span>{label}</span>
                            {control === "textarea" ? (
                                <textarea
                                    rows={2}
                                    value={value}
                                    onChange={(event) => onChange(name, event.target.value)}
                                />
                            ) : (
                                <input
                                    type={control ?? "text"}
                                    value={value}
                                    onChange={(event) => onChange(name, event.target.value)}
                                />
                            )}
                        </label>
                    );
                })}
            </div>
        </section>
    );
}

interface CardListProps {
    selectedId: string;
    onSelect: (card: PlaygroundCard) => void;
}

function CardList({ selectedId, onSelect }: CardListProps) {
    return (
        <section className="section">
            <h2>Select a Card</h2>
            {cards.map((card) => (
                <button
                    key={card.id}
                    className="card-option"
                    type="button"
                    aria-pressed={selectedId === card.id}
                    onClick={() => onSelect(card)}
                >
                    <span>{card.label}</span>
                    {selectedId === card.id && <span className="selected">Selected</span>}
                </button>
            ))}
        </section>
    );
}

export function Playground() {
    const [card, setCard] = useState<PlaygroundCard>(cards[0]);
    const [edits, setEdits] = useState<Partial<Record<string, CardValues>>>({});
    const [theme, setTheme] = useState<Theme>("system");
    const [target, setTarget] = useState<LinkTarget>("_blank");
    const values = edits[card.id] ?? {};

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        document.documentElement.classList.toggle("light", theme === "light");
    }, [theme]);

    function updateValue(name: string, value: string) {
        setEdits((current) => ({
            ...current,
            [card.id]: { ...current[card.id], [name]: value },
        }));
    }

    return (
        <main className="playground">
            <header className="page-header">
                <h1>Component Cards</h1>
                <span>Playground</span>
            </header>

            <div className="layout">
                <div className="main-column">
                    <CardContent fields={card.fields} values={values} onChange={updateValue} />

                    <section className="section">
                        <h2>Card Preview</h2>
                        <div className="card-preview">{card.render(values, target)}</div>
                    </section>

                    <section className="section">
                        <h2>Two-card Layouts</h2>
                        {cards[0].render(edits[cards[0].id] ?? {}, target)}
                        {cards[1].render(edits[cards[1].id] ?? {}, target)}
                    </section>
                </div>

                <aside className="side-column">
                    <CardList selectedId={card.id} onSelect={setCard} />

                    <section className="section">
                        <h2>Global Settings</h2>
                        <label className="setting">
                            <span>Theme</span>
                            <select
                                value={theme}
                                onChange={(event) => setTheme(event.target.value as Theme)}
                            >
                                <option value="system">System</option>
                                <option value="light">Light</option>
                                <option value="dark">Dark</option>
                            </select>
                        </label>
                        {card.supportsLinkTarget && (
                            <label className="setting">
                                <span>Link Target</span>
                                <select
                                    value={target}
                                    onChange={(event) => setTarget(event.target.value as LinkTarget)}
                                >
                                    <option value="_blank">New tab</option>
                                    <option value="_self">Same tab</option>
                                </select>
                            </label>
                        )}
                    </section>
                </aside>
            </div>
        </main>
    );
}
