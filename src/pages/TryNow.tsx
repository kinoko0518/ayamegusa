import { useState, useCallback } from 'react'
import { convert_with_no_meta } from 'aozora-rs-xhtml'
import styles from './TryNow.module.css'

export default function TryNow() {
    const [input, setInput] = useState('')
    const [parsedHtml, setParsedHtml] = useState('')
    const [error, setError] = useState<string | null>(null)

    const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = e.target.value
        setInput(value)

        try {
            const result = convert_with_no_meta(value)
            setParsedHtml(result)
            setError(null)
        } catch (err) {
            // パースエラー時は最後の成功結果を保持し、エラーを記録
            setError(err instanceof Error ? err.message : String(err))
        }
    }, [])

    return (
        <main className={styles.container}>
            <section className={styles.inputSection}>
                <div className={styles.header}>
                    <div className={styles.titleGroup}>
                        <h1 className={styles.title}>今すぐ試す</h1>
                        <p className={styles.subtitle}>入力がリアルタイムに変換されます</p>
                    </div>
                    <div className={styles.headerRight}>
                        <a href="#/" className={styles.backButton}>
                            トップに戻る
                        </a>
                        <div className={`${styles.errorIndicator} ${error ? styles.visible : ''}`} />
                    </div>
                </div>
                <div className={styles.inputWrapper}>
                    <textarea
                        className={styles.textarea}
                        value={input}
                        onChange={handleChange}
                        placeholder="青空文庫書式のテキストを入力..."
                    />
                </div>
            </section>
            <section className={styles.outputSection}>
                <div
                    className={`${styles.output} aozora-content`}
                    dangerouslySetInnerHTML={{ __html: parsedHtml }}
                />
            </section>
        </main>
    )
}
