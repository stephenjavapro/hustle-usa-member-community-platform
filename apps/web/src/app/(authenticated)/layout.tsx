import React from 'react';
import styles from './layout.module.scss';

// These will be replaced with real components when built
function TopBarPlaceholder() {
  return <div className={styles.topBar}>Top Bar</div>;
}

function BottomTabBarPlaceholder() {
  return <div className={styles.bottomTabBar}>Bottom Tab Bar</div>;
}

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell}>
      <TopBarPlaceholder />
      <main className={styles.content}>{children}</main>
      <BottomTabBarPlaceholder />
    </div>
  );
}