import { useMemo } from 'react'
import { convert_with_no_meta } from 'aozora-rs-xhtml'
import styles from './ParsedContent.module.css'

interface ParsedContentProps {
    /** 青空文庫書式のテキスト */
    aozoraText: string
}

/**
 * 青空文庫書式テキストをパースしてHTMLとして表示する。
 */
export default function ParsedContent({ aozoraText }: ParsedContentProps) {
    const parsedHtml = useMemo(() => {
        try {
            return convert_with_no_meta(aozoraText)
        } catch {
            return `<p>${aozoraText}</p>`
        }
    }, [aozoraText])

    return (
        <section className={styles.container}>
            <div
                className="aozora-content"
                dangerouslySetInnerHTML={{ __html: parsedHtml }}
            />
        </section>
    )
}
