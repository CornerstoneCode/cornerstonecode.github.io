type IconProps = {
  className?: string;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconBuild({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 3.5 4 8l8 4.5L20 8 12 3.5Z" {...stroke} />
      <path d="m4 12 8 4.5L20 12" {...stroke} />
      <path d="m4 16 8 4.5L20 16" {...stroke} />
    </svg>
  );
}

export function IconConnect({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="6" cy="12" r="2.25" {...stroke} />
      <circle cx="17.5" cy="6.5" r="2.25" {...stroke} />
      <circle cx="17.5" cy="17.5" r="2.25" {...stroke} />
      <path d="M8.2 11.2 15.3 7.6M8.2 12.8l7.1 3.6" {...stroke} />
    </svg>
  );
}

export function IconModernize({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M4.5 8.5V6.75A2.25 2.25 0 0 1 6.75 4.5h10.5A2.25 2.25 0 0 1 19.5 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H12" {...stroke} />
      <path d="M4.5 14.5A4.5 4.5 0 0 0 9 19h1.25" {...stroke} />
      <path d="M8.25 16.75 10.25 19l-2 2.25" {...stroke} />
    </svg>
  );
}

export function IconLead({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="8" {...stroke} />
      <path d="m14.9 9.1-1.15 4.65L9.1 14.9l1.15-4.65L14.9 9.1Z" {...stroke} />
      <path d="M12 4.5v1.25M12 18.25V19.5M4.5 12h1.25M18.25 12H19.5" {...stroke} />
    </svg>
  );
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M5 12.5 9.2 17 19 7.5" {...stroke} />
    </svg>
  );
}

const icons = {
  build: IconBuild,
  connect: IconConnect,
  modernize: IconModernize,
  lead: IconLead,
} as const;

export function ServiceIcon({
  slug,
  className,
}: {
  slug: keyof typeof icons;
  className?: string;
}) {
  const Icon = icons[slug];
  return <Icon className={className} />;
}
