export const SimpleTable = ({ headers, rows }: { headers: string[]; rows: string[][] }) => (
  <div className="rounded-xl border border-border overflow-hidden text-sm">
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-card">
            {headers.map((h) => (
              <th key={h} className="px-4 py-2.5 font-display font-semibold text-xs text-foreground whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row[0]} className="hover:bg-card/60 transition-colors align-top">
              {row.map((cell, i) => (
                <td key={i} className={i === 0 ? "px-4 py-3 font-display font-medium text-foreground" : "px-4 py-3 text-muted-foreground"}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

interface Option {
  name: string;
  why: string;
  chosen?: boolean;
}

interface DecisionProps {
  question: string;
  options: Option[];
  proof?: { type: string; text: string };
  evidence?: { level: string; text: string }[];
  call: string;
  owner: string;
  tradeoff?: string;
  status: string;
}

const Label = ({ children }: { children: string }) => (
  <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">{children}</p>
);

export const Decision = ({ question, options, proof, evidence, call, tradeoff, owner, status }: DecisionProps) => (
  <div className="space-y-4">
    <div>
      <Label>The question</Label>
      <p>{question}</p>
    </div>
    <div>
      <Label>Options</Label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((o) => (
          <div key={o.name} className={`rounded-xl p-4 border ${o.chosen ? "bg-accent/5 border-accent/30" : "bg-card border-border"}`}>
            <p className={`text-xs font-display font-semibold tracking-widest uppercase mb-1.5 ${o.chosen ? "text-accent" : "text-muted-foreground"}`}>
              {o.chosen ? "Chosen" : "Rejected"}
            </p>
            <p className="font-display font-semibold text-sm text-foreground mb-1">{o.name}</p>
            <p className="text-sm text-muted-foreground">{o.why}</p>
          </div>
        ))}
      </div>
    </div>
    {proof && (
      <div>
        <Label>{`Proof · ${proof.type}`}</Label>
        <p>{proof.text}</p>
      </div>
    )}
    {evidence && (
      <div>
        <Label>Evidence</Label>
        <ul className="space-y-1.5">
          {evidence.map((e) => (
            <li key={e.level}><strong className="text-foreground">{e.level}:</strong> {e.text}</li>
          ))}
        </ul>
      </div>
    )}
    <div className="rounded-xl border border-border bg-card p-4 space-y-2">
      <Label>Final call</Label>
      <p className="font-display font-semibold text-sm text-foreground">{call}</p>
      {tradeoff && (
        <p className="text-sm text-muted-foreground"><strong className="text-foreground">Trade-off:</strong> {tradeoff}</p>
      )}
      <p className="text-sm text-muted-foreground"><strong className="text-foreground">Decided by:</strong> {owner}</p>
      <p className="text-sm text-muted-foreground"><strong className="text-foreground">Status:</strong> {status}</p>
    </div>
  </div>
);

export const Screen = ({ src, label, desc, alt, narrow }: { src: string; label: string; desc: string; alt?: string; narrow?: boolean }) => (
  <figure className={`space-y-2 ${narrow ? "max-w-[280px] mx-auto" : ""}`}>
    <div className="rounded-xl overflow-hidden border border-border bg-card">
      <img src={src} alt={alt ?? label} className="w-full h-auto block" loading="lazy" />
    </div>
    <figcaption>
      <p className="font-display font-semibold text-xs text-foreground">{label}</p>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </figcaption>
  </figure>
);
