import React from 'react';
import styles from './layout.module.scss';

// ProfileSetupProvider will wrap this layout once built
// It will hold in-progress form state across all four phases

export default function ProfileSetupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell}>
      <main className={styles.content}>{children}</main>
    </div>
  );
}