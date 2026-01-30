import { useState, useEffect, useRef, useCallback } from 'react'
import TextCard from './TextCard'
import styles from './CardCarousel.module.css'

const CARDS = [
    {
        aozoraText: `［＃２字下げ］有明［＃「有明」は中見出し］


起伏の雪は
あかるい桃の漿《しる》をそそがれ
青ぞらにとけのこる月は
やさしく天に咽喉《のど》を鳴らし
もいちど散乱のひかりを呑む
　　（波羅僧羯諦《ハラサムギヤテイ》　菩提《ボージユ》　薩婆訶《ソハカ》）
［＃地付き］（一九二二、四、一三）`,
        title: '春と修羅',
        url: 'https://www.aozora.gr.jp/cards/000081/card1058.html'
    },
    {
        aozoraText: `　犠牲者。道徳の過渡期《かとき》の犠牲者。あなたも、私も、きっとそれなのでございましょう。
　革命は、いったい、どこで行われているのでしょう。すくなくとも、私たちの身のまわりに於《お》いては、古い道徳はやっぱりそのまま、みじんも変らず、私たちの行く手をさえぎっています。海の表面の波は何やら騒いでいても、その底の海水は、革命どころか、みじろぎもせず、狸寝入《たぬきねい》りで寝そべっているんですもの。`,
        title: '斜陽',
        url: 'https://www.aozora.gr.jp/cards/000035/card1565.html'
    },
    {
        aozoraText: `カチェリーナは手も折れよとばかりもみながら、部屋じゅう歩き回っておりましてな、しかも頬《ほっ》ぺたには赤いしみができておる――この病気にはえて［＃「えて」に傍点］ありがちなやつで。カチェリーナは娘をつかまえて『このごくつぶし、お前はただで食って飲んで、ぬくぬくと澄ましているね』とやるんでがす。`,
        title: '罪と罰',
        url: 'https://www.aozora.gr.jp/cards/000363/card56656.html'
    }
]

/**
 * カードカルーセル。
 * sin(t)ベースの統一スクロールで全カードが同期して移動。
 * 端に到達したカードはループして反対側に現れる。
 */
export default function CardCarousel() {
    const [isHovered, setIsHovered] = useState(false)
    const [scrollOffset, setScrollOffset] = useState(0)
    const trackRef = useRef<HTMLDivElement>(null)
    const animationRef = useRef<number>(0)
    const startTimeRef = useRef<number>(0)

    const handleHoverStart = useCallback(() => setIsHovered(true), [])
    const handleHoverEnd = useCallback(() => setIsHovered(false), [])

    useEffect(() => {
        if (isHovered) return

        const animate = (timestamp: number) => {
            if (!startTimeRef.current) startTimeRef.current = timestamp
            const elapsed = (timestamp - startTimeRef.current) / 1000
            // 周期5秒、動作1秒・停止4秒の比率
            const cyclePosition = (elapsed % 5) / 5
            // 0～0.2（1/5）の間だけ動作、0.2～1.0（4/5）は停止
            const velocity = cyclePosition < 0.2
                ? Math.sin(cyclePosition * 5 * Math.PI) // 0→1→0のスムーズな動き
                : 0
            setScrollOffset(prev => prev + velocity * 4.0)
            animationRef.current = requestAnimationFrame(animate)
        }

        animationRef.current = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(animationRef.current)
    }, [isHovered])

    // カードを2倍に複製してシームレスループを実現
    const duplicatedCards = [...CARDS, ...CARDS]

    // トラックの半分の幅でループ
    const trackWidth = trackRef.current?.scrollWidth ?? 0
    const halfWidth = trackWidth / 2
    const loopedOffset = halfWidth > 0 ? scrollOffset % halfWidth : scrollOffset

    return (
        <section className={styles.carousel}>
            <div
                ref={trackRef}
                className={styles.track}
                style={{ transform: `translateX(-${loopedOffset}px)` }}
            >
                {duplicatedCards.map((card, index) => (
                    <TextCard
                        key={index}
                        aozoraText={card.aozoraText}
                        title={card.title}
                        url={card.url}
                        onHoverStart={handleHoverStart}
                        onHoverEnd={handleHoverEnd}
                    />
                ))}
            </div>
        </section>
    )
}
