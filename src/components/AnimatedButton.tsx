import styles from './AnimatedButton.module.css'

interface AnimatedButtonProps {
    /** ボタンのテキスト */
    text: string
    /** リンク先URL */
    href?: string
    /** クリック時のイベントハンドラ */
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
    /** 追加のクラス名 */
    className?: string
}

/**
 * ホバー時に背景が広がるアニメーション付きボタン
 */
export default function AnimatedButton({
    text,
    href,
    onClick,
    className = ''
}: AnimatedButtonProps) {
    return (
        <a
            href={href}
            className={`${styles.button} ${className}`}
            onClick={onClick}
            target={href?.startsWith('http') ? '_blank' : undefined}
            rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
            <span className={styles.circle} aria-hidden="true">
                <span className={`${styles.icon} ${styles.arrow}`} />
            </span>
            <span className={styles.buttonText}>{text}</span>
        </a>
    )
}
