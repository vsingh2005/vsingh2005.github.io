import React from "react";

// Pieces that the three machine pages share.
export const heading = "text-2xl sm:text-3xl font-display font-extrabold text-brand-navy dark:text-white";
export const small = "text-xl sm:text-2xl font-display font-extrabold text-brand-navy dark:text-white";
export const body = "mt-5 text-lg sm:text-[1.3rem] sm:leading-[1.65] text-brand-slate dark:text-gray-300";

const at = (file: string) => `/images/projects/${file}.webp`;

export interface Step { files: string[]; alt: string; name: string; text: string }

/** One part, from the first try to the last one. */
export function Versions({ title, intro, steps }: { title: string; intro: string; steps: Step[] }) {
  return (
    <div className="story-part">
      <h3 className={small}>{title}</h3>
      <p className="mt-2 text-lg sm:text-[1.3rem] sm:leading-[1.65] text-brand-slate dark:text-gray-300">{intro}</p>
      <ol className="story-steps" style={{ "--steps": steps.length } as React.CSSProperties}>
        {steps.map((s, i) => (
          <li key={s.name} className={i === steps.length - 1 ? "is-last" : ""}>
            <div className="story-picture">
              {s.files.map((f, k) => <img key={f} src={at(f)} alt={k ? "" : s.alt} loading="lazy" />)}
            </div>
            <p><b>{s.name}</b> {s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Drawing sheets and charts in a row that scrolls sideways. Each opens in full size. */
export function Sheets({ sheets, label }: { sheets: [string, string][]; label: string }) {
  return (
    <div className="story-wide story-sheets" role="group" aria-label={label} tabIndex={0}>
      {sheets.map(([file, name]) => (
        <a key={file} href={at(file)} target="_blank" rel="noopener noreferrer">
          <img src={at(file)} alt="" loading="lazy" />
          <span>{name}</span>
        </a>
      ))}
    </div>
  );
}

export interface Box { name: string; text: string }

/** What is connected to what, from left to right. */
export function Wires({ chain, ends, children }: { chain: Box[]; ends: Box[]; children: React.ReactNode }) {
  const box = (b: Box) => <React.Fragment key={b.name}><b>{b.name}</b><span>{b.text}</span></React.Fragment>;
  return (
    <div className="story-wide story-wires">
      <ol>
        {chain.map((b) => <li key={b.name}>{box(b)}</li>)}
        <li><ul>{ends.map((b) => <li key={b.name}>{box(b)}</li>)}</ul></li>
      </ol>
      <p>{children}</p>
    </div>
  );
}

/** The film at the top of the page. */
export function Film({ file, label }: { file: string; label: string }) {
  return (
    <figure className="story-wide story-film">
      <video src={`/images/projects/${file}.mp4?v=5`} poster={`/images/projects/${file}.webp?v=5`} aria-label={label} muted playsInline autoPlay loop />
    </figure>
  );
}
