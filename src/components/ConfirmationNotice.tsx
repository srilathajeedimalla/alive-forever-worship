import { InfoIcon } from "./Icons";

interface ConfirmationNoticeProps {
  title: string;
  description: string;
}

export default function ConfirmationNotice({
  title,
  description,
}: ConfirmationNoticeProps) {
  return (
    <aside className="rounded-xl border border-border-subtle bg-surface-tint p-5 text-sm text-foreground">
      <div className="flex items-start gap-3">
        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-logo-blue-accessible" />
        <div>
          <p className="font-semibold text-navy">{title}</p>
          <p className="mt-1 leading-relaxed text-foreground/85">
            {description}
          </p>
        </div>
      </div>
    </aside>
  );
}
