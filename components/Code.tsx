const TOKEN =
  /(--[^\n]*|#[^\n]*|\/\/[^\n]*|"""[\s\S]*?""")|('[^'\n]*'|"[^"\n]*")|\b(local|for|in|do|if|then|end|return|def|function|const|let|perform|select|from|where|order|by|update|into|join|on|and|limit|is|not|null|raise|exception|using|errcode|any|class|else)\b|\b(\d[\d_.]*)\b/g;

/** Small highlighter that colours comments, strings, keywords and numbers. */
export function Code({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let at = 0;
  for (const match of text.matchAll(TOKEN)) {
    const [all, comment, string, keyword] = match;
    if (match.index > at) parts.push(text.slice(at, match.index));
    const color = comment ? "#8f8d9c" : string ? "#ffb27f" : keyword ? "#b9a2ff" : "#7fe9ff";
    parts.push(
      <span key={match.index} style={{ color }}>
        {all}
      </span>,
    );
    at = match.index + all.length;
  }
  parts.push(text.slice(at));
  return (
    <pre tabIndex={0} aria-label="Code excerpt" className="overflow-x-auto p-5 font-mono text-[14px] leading-[1.7] text-white/90">
      <code>{parts}</code>
    </pre>
  );
}
