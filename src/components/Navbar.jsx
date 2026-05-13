"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext } from "react";

import styles from "./Navbar.module.css";
import NavItem from "@/components/NavItem";
import Badge from "@/components/Badge";
import Planet from "@/components/icons/Planet";
import { NAV_LINKS } from "@/constants/navLinks";
import { WishlistContext } from "@/contexts/WishlistContext";

const navbarItems = [
  {
    title: "About Us",
    link: "/about_us",
  },
  {
    title: "Destination",
    link: "/destination",
  },
  {
    title: "NASA Collaboration",
    link: "/nasa_collaboration",
  },
];

export default function Navbar() {
  const currentPath = usePathname();
  const { WishlistCount } = useContext(WishlistContext);

  return (
    <header className={styles.headerContainer}>
      <div className={styles.navbarLogo}>
        <a href="/">
          <img src="/shared/logo.svg" alt="" /> GALACTICA
        </a>
      </div>
      <div className={styles.decorativeLine} />
      <nav className={styles.navbar}>
        <div className={styles.navbarBG} />
        <ul className={styles.navbarList}>
          {NAV_LINKS.map((item, index) => (
            <NavItem
              key={item.link}
              index={index + 1}
              title={item.title}
              link={item.link}
              isActive={item.link === currentPath}
            />
          ))}

          <li className={styles.wishlistBadge} aria-label="Wishlist"></li>
        </ul>

        <Badge count={WishlistCount}>
          <Planet color="white" />
        </Badge>
      </nav>
    </header>
  );
}
