import Hero from '../components/Hero'
import TateWaka from '../components/TateWaka'
import CardCarousel from '../components/CardCarousel'
import ParsedContent from '../components/ParsedContent'
import ActionButtons from '../components/ActionButtons'
import styles from './TopPage.module.css'

import TOPPAGE_CONTENT from '../../contents/pages/toppage.txt?raw'

export default function TopPage() {
    return (
        <main className={styles.main}>
            <Hero />
            <TateWaka />
            <ActionButtons />
            <CardCarousel />
            <ParsedContent aozoraText={TOPPAGE_CONTENT} />
        </main>
    )
}
