import { useLocation, Link } from "react-router-dom";
import styles from "./Footer.module.css";
import { NAV_LINKS } from "../../../hyf-assignment-template/courses/frontend/react/space-galactica-app/src/constants/navLinks";
import { SocialMediaItem } from "../../../hyf-assignment-template/courses/frontend/react/space-galactica-app/src/components/SocialMediaItem.jsx";

export const Footer = () => {
  const { pathname } = useLocation();

  return (
    <footer className={pathname !== "/" ? styles.footer : styles.hidden}>
      <div className={styles.footerDescription}>
        <h3>Galactica</h3>
        <p>
          Explore the universe and beyond. Your journey to the stars starts
          here.
        </p>
        <p>&copy; 2024 Galactica. All rights reserved.</p>
      </div>

      <div className={styles.pages}>
        <h3>Pages</h3>
        <ul>
          {NAV_LINKS.map((item) => (
            <li key={item.link}>
              <Link to={item.link}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.footerLinks}>
        <h3>Follow us</h3>
        <ul className={styles.footerList}>
          <SocialMediaItem
            url="https://facebook.com"
            title="Facebook"
            icon="public/socialmedia/facebook.png"
          />
          <SocialMediaItem
            url="https://instagram.com"
            title="Instagram"
            icon="public/socialmedia/instagram.png"
          />
          <SocialMediaItem
            url="https://tiktok.com"
            title="Tiktok"
            icon="public/socialmedia/tiktok.png"
          />
          <SocialMediaItem
            url="https://linkedin.com"
            title="LinkedIn"
            icon="public/socialmedia/linkedin.png"
          />

          {/*<li>
            <a href="https://google.com">On the streets at night</a>
          </li> */}
        </ul>
      </div>
    </footer>
  );
};
