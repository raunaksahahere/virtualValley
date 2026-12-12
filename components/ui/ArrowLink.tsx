import { ChevronRight } from "lucide-react";

type ArrowLinkProps = {
  children: React.ReactNode;
  className?: string;
} & ({ href: string; download?: boolean; onClick?: never } | { onClick: () => void; href?: never; download?: never });

export default function ArrowLink({ children, className = "", href, download, onClick }: ArrowLinkProps) {
  const classes = `group/arrow inline-flex min-h-11 items-center gap-3 text-left text-base text-heading ${className}`;
  const content = (
    <>
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-300 group-hover/arrow:bg-lime group-hover/arrow:text-lime-ink">
        <ChevronRight size={16} className="transition-transform duration-300 group-hover/arrow:translate-x-0.5" />
      </span>
      <span className="underline-offset-4 group-hover/arrow:underline">{children}</span>
    </>
  );

  return href ? (
    <a href={href} download={download} className={classes}>{content}</a>
  ) : (
    <button type="button" onClick={onClick} className={classes}>{content}</button>
  );
}
