import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const pages = [
  ["/", "Home"],
  ["/events", "Events"],
  ["/news", "News"],
  ["/service", "Services & Contacts"],
  ["/join", "Join Us"],
] as const;

type SitePath = (typeof pages)[number][0];

export default function SitePage({
  path,
  heading,
  children,
}: {
  path: SitePath;
  heading: string;
  children?: ReactNode;
}) {
  return (
    <div className="site">
      <nav className="menu" aria-label="Main navigation">
        {pages.map(([href, label]) => (
          <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>
            {label}
          </Link>
        ))}
        <Image src="/images/GTMaNcolored.jpg" alt="GTMN" width={43} height={43} unoptimized />
      </nav>
      <main>
        <h1>{heading}</h1>
        {children}
      </main>
    </div>
  );
}
