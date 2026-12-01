import { AnimatePresence } from 'motion/react';

import { useBreakpoint } from 'hooks/useBreakpoint';
import type { Email, EmailActions } from 'hooks/useEmails';

import { InboxCard } from './InboxCard';

const supportsGridLanes = typeof CSS !== 'undefined' && Boolean(CSS.supports?.('display', 'grid-lanes'));

export function EmailBundle({
  emails,
  actions,
  onOpenEmail,
  layoutKey,
}: {
  emails: Email[];
  actions: EmailActions;
  onOpenEmail: (emailId: string) => void;
  layoutKey?: string;
}) {
  const breakpoint = useBreakpoint();

  if (supportsGridLanes) {
    return (
      <section aria-label="Email feed" className="masonry-grid-lanes gap-md w-full max-w-5xl pb-24 sm:pb-0">
        <AnimatePresence key={layoutKey}>
          {emails.map((email) => (
            <InboxCard key={email.id} email={email} actions={actions} onOpen={onOpenEmail} />
          ))}
        </AnimatePresence>
      </section>
    );
  }

  const columnCount = breakpoint === 'sm' ? 1 : breakpoint === 'md' || breakpoint === 'lg' ? 2 : 3;
  const columns = Array.from({ length: columnCount }, () => [] as Email[]);
  emails.forEach((email, index) => {
    columns[index % columnCount].push(email);
  });

  return (
    <section aria-label="Email feed" className="gap-md flex w-full max-w-5xl items-start pb-24 sm:pb-0">
      {columns.map((colEmails, colIndex) => (
        <div key={colIndex} className="gap-md flex min-w-0 flex-1 flex-col">
          <AnimatePresence key={layoutKey}>
            {colEmails.map((email) => (
              <InboxCard key={email.id} email={email} actions={actions} onOpen={onOpenEmail} />
            ))}
          </AnimatePresence>
        </div>
      ))}
    </section>
  );
}
