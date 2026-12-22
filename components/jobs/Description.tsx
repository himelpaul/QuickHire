/**
 * Employers type plain text. A blank line starts a paragraph, a line ending in
 * a colon becomes a heading, and lines starting with a dash become a list.
 */
export default function Description({ text }: { text: string }) {
  const blocks: { kind: "heading" | "text" | "list"; lines: string[] }[] = [];
  let joined = false;

  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      joined = false;
      continue;
    }
    const kind = /^[-•*]\s+/.test(line)
      ? "list"
      : line.endsWith(":") && line.length < 60
        ? "heading"
        : "text";
    const last = blocks.at(-1);
    const content = line.replace(/^[-•*]\s+/, "");

    if (last && kind !== "heading" && last.kind === kind && (joined || kind === "list")) {
      last.lines.push(content);
    } else {
      blocks.push({ kind, lines: [kind === "heading" ? content.slice(0, -1) : content] });
    }
    joined = true;
  }

  return (
    <div className="max-w-[65ch] space-y-4 break-words">
      {blocks.map(({ kind, lines }, index) => {
        if (kind === "heading") {
          return (
            <h2 key={index} className="pt-4 text-2xl">
              {lines[0]}
            </h2>
          );
        }
        if (kind === "list") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5 marker:text-brand">
              {lines.map((line, item) => (
                <li key={item}>{line}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="whitespace-pre-line">
            {lines.join("\n")}
          </p>
        );
      })}
    </div>
  );
}
