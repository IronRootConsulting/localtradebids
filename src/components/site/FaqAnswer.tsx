import { withBase } from "@/lib/base";

const REFUND_PHRASE = "except as described in our Refund Policy";

export function FaqAnswer({ text, className }: { text: string; className?: string }) {
  const at = text.indexOf(REFUND_PHRASE);
  if (at < 0) return <p className={className}>{text}</p>;
  return (
    <p className={className}>
      {text.slice(0, at)}
      <a className="link" href={withBase("terms/#refund-policy")}>
        {REFUND_PHRASE}
      </a>
      {text.slice(at + REFUND_PHRASE.length)}
    </p>
  );
}
