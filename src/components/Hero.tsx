import styles from './Hero.module.css'

export default function Hero() {
    return (
        <section className={styles.hero}>
            <h1 className={styles.title}>あやめぐさ</h1>
            <p className={styles.description}>
                文目プロジェクトは青空文庫の周辺ツールの
                <br />
                包括近代化を目指すプロジェクトです。
            </p>
        </section>
    )
}
