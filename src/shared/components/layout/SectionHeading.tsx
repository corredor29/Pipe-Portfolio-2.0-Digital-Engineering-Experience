import type { ReactNode } from 'react';
export function SectionHeading({
  children,
  id,
}: {
  children: ReactNode;
  id: string;
}) {
  return (
    <h2 id={id} tabIndex={-1}>
      {children}
    </h2>
  );
}
