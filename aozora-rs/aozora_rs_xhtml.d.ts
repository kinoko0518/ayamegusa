/* tslint:disable */
/* eslint-disable */

export class NovelResult {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    author: string;
    body: string;
    title: string;
}

/**
 * 一行目はタイトル、二行目は著者名、【テキスト中に現れる記号について】を無視といった
 * 特別な表記を考慮し、メタデータとして解析します。
 *
 * 既存の青空文庫書式で書かれた作品をパースして独自の表示を行いたいときなどに有用です。
 */
export function convert_with_meta(input: string): NovelResult;

/**
 * 一行目はタイトル、二行目は著者名、【テキスト中に現れる記号について】を無視といった
 * 特別な表記を一切考慮せず、入力すべてに対して常に一般的なルールに基づきパースを行います。
 *
 * 自身のサイトの中に青空文庫書式で書いたテキストをHTMLとして埋め込みたいときなどにご活用ください。
 */
export function convert_with_no_meta(input: string): string;
