import { useState, useMemo } from 'react'
import { convert_with_no_meta } from 'aozora-rs-xhtml'
import styles from './TextCard.module.css'

interface TextCardProps {
    /** 青空文庫書式のテキスト */
    aozoraText: string
    /** 作品名 */
    title: string
    /** リンク先URL */
    url: string
    /** ホバー開始コールバック（アニメーション停止用） */
    onHoverStart?: () => void
    /** ホバー終了コールバック（アニメーション再開用） */
    onHoverEnd?: () => void
}

/**
 * 青空文庫書式テキストをパースして縦書きカードとして表示する。
 * 各カードは独自のホバー状態を持ち、ホバー時のみオリジナルを表示。
 * アニメーション停止/再開は親に通知。
 */
export default function TextCard({
    aozoraText,
    title,
    url,
    onHoverStart,
    onHoverEnd
}: TextCardProps) {
    // 各カード固有のホバー状態（オリジナル表示用）
    const [isHovered, setIsHovered] = useState(false)

    const parsedHtml = useMemo(() => {
        try {
            return convert_with_no_meta(aozoraText)
        } catch {
            return aozoraText
        }
    }, [aozoraText])

    const handleMouseEnter = () => {
        setIsHovered(true)
        onHoverStart?.()
    }

    const handleMouseLeave = () => {
        setIsHovered(false)
        onHoverEnd?.()
    }

    return (
        <div
            className={styles.card}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {isHovered ? (
                <div className={styles.original}>
                    <pre>{aozoraText}</pre>
                </div>
            ) : (
                <div
                    className={`${styles.parsed} aozora-content`}
                    dangerouslySetInnerHTML={{ __html: parsedHtml }}
                />
            )}
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.source}
                onClick={(e) => e.stopPropagation()}
            >
                {title}
            </a>
        </div>
    )
}
