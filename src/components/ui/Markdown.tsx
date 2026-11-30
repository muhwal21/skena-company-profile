import type { ReactNode } from "react";

// Ubah **tebal** dan *miring* di dalam satu baris
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2)
      return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

// Penampil Markdown sederhana: judul (#, ##, ###), daftar (-), dan paragraf
export default function Markdown({ content }: { content: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  let paragraph: string[] = [];

  const flush = () => {
    if (paragraph.length) {
      blocks.push(<p key={blocks.length}>{inline(paragraph.join(" "))}</p>);
      paragraph = [];
    }
    if (list.length) {
      blocks.push(
        <ul key={blocks.length} className="list-disc space-y-1 pl-6">
          {list.map((item, i) => (
            <li key={i}>{inline(item)}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };

  for (const raw of content.split("\n")) {
    const line = raw.trim();
    if (!line) {
      flush();
    } else if (/^#{1,3} /.test(line)) {
      flush();
      const level = line.indexOf(" ");
      const text = line.slice(level + 1);
      const className = "font-display font-bold text-slate-900";
      blocks.push(
        level === 1 ? (
          <h2 key={blocks.length} className={`${className} text-2xl`}>
            {inline(text)}
          </h2>
        ) : level === 2 ? (
          <h3 key={blocks.length} className={`${className} text-xl`}>
            {inline(text)}
          </h3>
        ) : (
          <h4 key={blocks.length} className={`${className} text-lg`}>
            {inline(text)}
          </h4>
        ),
      );
    } else if (/^[-*] /.test(line)) {
      if (paragraph.length) flush();
      list.push(line.slice(2));
    } else {
      if (list.length) flush();
      paragraph.push(line);
    }
  }
  flush();

  return <div className="space-y-4 text-base leading-relaxed text-slate-700">{blocks}</div>;
}
