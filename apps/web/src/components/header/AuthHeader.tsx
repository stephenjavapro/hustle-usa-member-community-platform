import { Logo } from '../../components/logo/Logo';
import styles from './layout.module.scss';

export const AuthHeader = () => {
  return (
    <header className={styles.header}>
      <Logo variant="black-lettering" className={styles.logo} />
      
    </header>
  );
}
