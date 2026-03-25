import styles from './Logo.module.css';

interface LogoProps {
  size?: 'small' | 'default';
  inverted?: boolean;
}

export function Logo({ size = 'default', inverted = false }: LogoProps) {
  return (
    <div className={`${styles.logo} ${size === 'small' ? styles.small : ''} ${inverted ? styles.inverted : ''}`}>
      <img
        src="/instride-icon.svg"
        alt=""
        className={styles.icon}
      />
      <img
        src="/instride-wordmark-full.svg"
        alt="InStride"
        className={styles.wordmark}
      />
    </div>
  );
}
