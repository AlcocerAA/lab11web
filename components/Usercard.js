import styles from './UserCard.module.css';
import { EnvelopeIcon } from '@heroicons/react/24/outline';

export default function UserCard({ name, email, image }) {
  return (
    <div className={`${styles.card} max-w-full`}>      
      <img src={image} alt="Profile" className={styles.avatar} />
      <div className={styles.info}>
        <h2 className={styles.name}>{name}</h2>
        <div className={styles.email}>
          <EnvelopeIcon className="w-4 h-4 text-gray-400" />
          <span>{email}</span>
        </div>
      </div>
    </div>
  );
}