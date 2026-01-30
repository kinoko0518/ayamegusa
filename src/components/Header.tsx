import { useState, useEffect } from 'react'
import styles from './Header.module.css'

export default function Header() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            // ヒーローセクションの高さを超えたらヘッダを表示
            const heroHeight = window.innerHeight * 0.3
            setIsVisible(window.scrollY > heroHeight)
        }

        window.addEventListener('scroll', handleScroll)
        handleScroll()

        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header className={`${styles.header} ${isVisible ? styles.visible : styles.hidden}`}>
            <a href="/" className={styles.siteTitle}>
                あやめぐさ
            </a>
            <nav className={styles.nav}>
                <a
                    href="#"
                    className={styles.navLink}
                    onClick={(e) => e.preventDefault()}
                >
                    おぼえがき
                </a>
                <a
                    href="#/try"
                    className={styles.navLink}
                >
                    今すぐ試す
                </a>
                <a
                    href="https://github.com/kinoko0518/aozora-rs"
                    className={styles.navLink}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    GitHub
                </a>
            </nav>
        </header>
    )
}
