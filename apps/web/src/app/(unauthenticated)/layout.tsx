import { PublicHeader } from '../../components/header/PublicHeader';
import styles from './layout.module.scss';

export default function UnauthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell}>
      <PublicHeader />
      <main className={styles.content}>{children}</main>
    </div>
  );
}