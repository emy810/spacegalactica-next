import styles from "./Footer.module.css";

export default function SocialMediaItem({ url, title, icon }) {
  return (
    <li>
      <a href={url} target="_blank" rel="noopener noreferrer">
        {icon && (
          <img
            src={`/socialmedia/${icon}`}
            alt={title}
            className={styles.socialIcon}
          />
        )}
        {title}
      </a>
    </li>
  );
}
