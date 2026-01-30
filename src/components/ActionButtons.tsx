import AnimatedButton from './AnimatedButton'
import styles from './ActionButtons.module.css'

export default function ActionButtons() {
    return (
        <section className={styles.container}>
            <AnimatedButton
                text="GitHubで開く"
                href="https://github.com/kinoko0518/aozora-rs"
            />
            <AnimatedButton
                text="今すぐ試す"
                href="#/try"
            />
        </section>
    )
}
