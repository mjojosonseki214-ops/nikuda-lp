# 肉のおくだ 店舗LP 実装指示書

---

## 1. 技術スタック

- HTML5 / CSS3 / Vanilla JavaScript
- フレームワーク不使用
- Google Fonts（Cormorant Garamond）使用
- ファイル構成：
  - index.html
  - style.css
  - script.js
  - assets/images/hero/
  - assets/images/textures/
  - assets/images/icons/
  - assets/images/sections/

---

## 2. ファイル構成

```
nikuda-lp/
├── index.html
├── style.css
├── script.js
└── assets/
    └── images/
        ├── hero/
        │   └── hero-bg.png
        ├── textures/
        │   ├── texture-washi.png
        │   ├── texture-parchment.png
        │   ├── texture-grain.png
        │   ├── texture-ink.png
        │   ├── texture-wood.png
        │   └── texture-linen.png
        ├── icons/
        │   ├── icon-arrow.png
        │   ├── icon-instagram.png
        │   ├── icon-clock.png
        │   ├── icon-pin.png
        │   ├── icon-quote.png
        │   └── icon-divider.png
        └── sections/
            ├── story-1-founder.png
            ├── story-2-second.png
            ├── story-3-third.png
            ├── craft-hands.png
            ├── craft-morning.png
            └── craft-tools.png
```

---

## 3. CSS変数（:root）

```css
:root {
  /* ブランドカラー */
  --color-primary: #D3121A;   /* 紅（くれない）*/
  --color-base: #F8F4EC;      /* 胡粉（ごふん）*/
  --color-dark: #1C1C1C;      /* 墨（すみいろ）*/
  --color-text: #1C1C1C;
  --color-text-muted: #6B6560;
  --color-border: #E0DAD0;

  /* フォント */
  --font-ja: "游明朝", "Yu Mincho", "YuMincho", serif;
  --font-en: "Cormorant Garamond", serif;

  /* スペーシング */
  --section-padding: 120px 40px;
  --section-padding-mobile: 80px 24px;
  --max-width: 960px;
}
```

---

## 4. 全体設計方針

- 背景色：`--color-base`（胡粉）をベースに、全セクション背景に `assets/images/textures/texture-washi.png` を opacity: 0.4 で重ねる
- グレインオーバーレイ：`assets/images/textures/texture-grain.png` を fixed で全画面に opacity: 0.08 で重ねる（すべてのページ要素の上）
- フォント：日本語は游明朝、英数字はCormorant Garamond
- 見出しのサイズ：デスクトップ 48px、スマホ 32px
- 本文のサイズ：デスクトップ 18px、スマホ 16px
- 行間：1.9
- 太字・装飾は最小限。余白で語る
- セクション間の区切りは `assets/images/icons/icon-divider.png` を中央配置（幅200px）
- スクロールアニメーション：各セクションがビューポートに入ったら fade-in + translateY(20px → 0) でふわっと表示

---

## 5. レスポンシブ対応

| ブレークポイント | 幅 |
|---------------|-----|
| スマホ | 375px〜 |
| タブレット | 768px〜 |
| デスクトップ | 1024px〜 |

- スマホファーストで設計
- 画像は全幅（width: 100%）
- テキストカラムは max-width: 720px、中央寄せ

---

## 6. ヘッダー

- 固定ヘッダー（position: fixed / top: 0）
- 背景：透明→スクロールしたら `--color-base` + blur
- 中央に店名「肉のおくだ」（游明朝 / 24px / letter-spacing: 0.2em）
- 高さ：64px
- z-index: 100

---

## 7. 各セクション実装詳細

---

### セクション一：ファーストビュー

```html
<section id="hero">
  <div class="hero-bg"></div>
  <div class="hero-content">
    <p class="hero-label">EST. 1952 · SHINGU, WAKAYAMA</p>
    <h1 class="hero-title">三代、肉を売ってきた。</h1>
    <p class="hero-sub">和歌山県新宮市。人口3万人の町に、<br>70年続く小さな肉屋があります。</p>
    <div class="hero-scroll">↓</div>
  </div>
</section>
```

**スタイル：**
- 高さ：100vh
- 背景画像：`assets/images/hero/hero-bg.png`（background-size: cover / background-position: center）
- 背景に黒のオーバーレイ：rgba(0,0,0,0.45)
- テキストカラー：白（#FFFFFF）
- `.hero-label`：Cormorant Garamond / 14px / letter-spacing: 0.3em / opacity: 0.8
- `.hero-title`：游明朝 / デスクトップ80px・スマホ48px / font-weight: normal / letter-spacing: 0.1em
- `.hero-sub`：游明朝 / 18px / line-height: 2 / opacity: 0.9
- コンテンツは画面中央（flexbox / justify-content: center / align-items: center）
- `.hero-scroll`：画面下部中央に配置、上下にゆっくりアニメーション

---

### セクション二：七十年の物語

```html
<section id="story">
  <div class="section-inner">
    <p class="section-label">STORY</p>
    <h2 class="section-title">七十年の物語</h2>
    <div class="story-grid">
      <div class="story-item">
        <div class="story-img-wrap">
          <img src="assets/images/sections/story-1-founder.png" alt="初代">
        </div>
        <p class="story-era">一代目 · 1952年</p>
        <p class="story-text">1952年、終戦から七年。一代目は新宮で小さな肉屋を始めた。人が好きすぎて、ものをただで配り続け、気づけば莫大な借金を抱えた。</p>
      </div>
      <div class="story-item">
        <div class="story-img-wrap">
          <img src="assets/images/sections/story-2-second.png" alt="二代目">
        </div>
        <p class="story-era">二代目 · 継承</p>
        <p class="story-text">二代目は横浜から帰ってきた。店を継いで初めて、億単位の借金を知った。それでも頭を下げ続け、一軒一軒信頼を積み重ねた。借金はすべて返した。</p>
      </div>
      <div class="story-item">
        <div class="story-img-wrap">
          <img src="assets/images/sections/story-3-third.png" alt="三代目">
        </div>
        <p class="story-era">三代目 · 現在</p>
        <p class="story-text">三代目はドイツからサッカーをやりきって帰ってきた。包丁を持ったことがなかった。それでも今日も、店に立っている。</p>
      </div>
    </div>
  </div>
</section>
```

**スタイル：**
- 背景：`--color-base` + `texture-parchment.png`（opacity: 0.3）
- `.story-grid`：デスクトップは3カラム、スマホは1カラム縦並び
- 各 `.story-item`：画像上・テキスト下
- `.story-img-wrap`：aspect-ratio: 4/3 / overflow: hidden / img は object-fit: cover
- `.story-era`：Cormorant Garamond / 13px / letter-spacing: 0.25em / `--color-text-muted`
- `.story-text`：游明朝 / 16px / line-height: 2

---

### セクション三：商品紹介（惣菜）

```html
<section id="products">
  <div class="section-inner">
    <p class="section-label">DAILY MENU</p>
    <h2 class="section-title">おかず、あります。</h2>
    <p class="section-lead">今日何があるかは、来てみないとわかりません。</p>
    <p class="section-note">※お母さんの気まぐれで変わる可能性があります。</p>
    <div class="products-img-wrap">
      <img src="assets/images/sections/craft-hands.png" alt="手仕事">
    </div>
  </div>
</section>
```

**スタイル：**
- 背景：`--color-dark`（墨）+ `texture-linen.png`（opacity: 0.05）
- テキストカラー：白（#FFFFFF）
- `.section-title`：游明朝 / デスクトップ56px・スマホ36px
- `.section-lead`：游明朝 / 20px / line-height: 2
- `.section-note`：游明朝 / 13px / `--color-text-muted`（薄いグレー）/ margin-top: 16px
- `.products-img-wrap`：max-width: 800px / 中央寄せ / margin-top: 60px

---

### セクション四：作る人たち

```html
<section id="people">
  <div class="section-inner">
    <p class="section-label">PEOPLE</p>
    <h2 class="section-title">作る人たち</h2>
    <div class="divider"><img src="assets/images/icons/icon-divider.png" alt=""></div>
    <div class="people-list">
      <div class="person-item">
        <p class="person-role">二代目・父</p>
        <p class="person-text">横浜から帰り、億の借金を背負った。頭を下げ続け、今がある。お客さんの多くが、この人に会いに来る。肉を選ぶ目、取引先との関係、常連客との会話。全部、この人が積み上げてきたものだ。</p>
      </div>
      <div class="divider"><img src="assets/images/icons/icon-divider.png" alt=""></div>
      <div class="person-item">
        <p class="person-role">お母さん</p>
        <p class="person-text">店をもっと良くしたいと、いつも考えてきた人。店舗の改築も、惣菜のメニューも、Instagramも、お母さんの提案から生まれた。黙って動いて、黙って形にする。毎日のおかずに、その人柄が出る。</p>
      </div>
      <div class="divider"><img src="assets/images/icons/icon-divider.png" alt=""></div>
      <div class="person-item">
        <p class="person-role">三代目・モーリー</p>
        <p class="person-text">ドイツでサッカーをやりきって、帰ってきた。包丁は持ったことがなかった。父は「教えるのが苦手」と言う。だから盗む。見て、真似て、繰り返す。70年続いたこの店を、100周年へ。その責任を背負って、今日も店に立っている。</p>
      </div>
      <div class="divider"><img src="assets/images/icons/icon-divider.png" alt=""></div>
      <div class="person-item">
        <p class="person-role">パートのおばちゃん</p>
        <p class="person-text">長年、お母さんと並んで惣菜を作ってきた。会話はなくても、息が合っている。何十年分の「いつも通り」が、今日のおかずになる。この店の味は、この二人なしには語れない。</p>
      </div>
    </div>
  </div>
</section>
```

**スタイル：**
- 背景：`--color-base` + `texture-washi.png`（opacity: 0.4）
- `.people-list`：max-width: 640px / 中央寄せ
- `.person-role`：游明朝 / 13px / letter-spacing: 0.2em / `--color-primary`（紅） / margin-bottom: 16px
- `.person-text`：游明朝 / 17px / line-height: 2.1 / `--color-text`
- `.person-item`：padding: 48px 0
- `.divider img`：width: 200px / display: block / margin: 0 auto / opacity: 0.4

---

### セクション五：手仕事

```html
<section id="craft">
  <div class="craft-inner">
    <div class="craft-img-col">
      <img src="assets/images/sections/craft-morning.png" alt="仕込みの朝" class="craft-img-main">
      <img src="assets/images/sections/craft-tools.png" alt="道具" class="craft-img-sub">
    </div>
    <div class="craft-text-col">
      <p class="section-label">CRAFT</p>
      <h2 class="section-title">手仕事</h2>
      <div class="divider"><img src="assets/images/icons/icon-divider.png" alt=""></div>
      <p class="craft-text">毎朝、仕込みから始まる。お母さんとおばちゃんが、今日も並んで立っている。メニューは前日に決まることもあれば、その朝に決まることもある。でも手を抜いたことは、一度もない。</p>
    </div>
  </div>
</section>
```

**スタイル：**
- 背景：`--color-dark`（墨）
- テキストカラー：`--color-base`（胡粉）
- `.craft-inner`：デスクトップは2カラム（画像左・テキスト右）、スマホは縦並び
- `.craft-img-main`：width: 100% / margin-bottom: 8px
- `.craft-img-sub`：width: 100%
- `.craft-text`：游明朝 / 17px / line-height: 2.2

---

### セクション六：お客様の声

```html
<section id="reviews">
  <div class="section-inner">
    <p class="section-label">VOICE</p>
    <h2 class="section-title">お客様の声</h2>
    <div class="divider"><img src="assets/images/icons/icon-divider.png" alt=""></div>
    <div class="reviews-list">
      <div class="review-item">
        <img src="assets/images/icons/icon-quote.png" alt="引用" class="review-quote-icon">
        <p class="review-text">毎週来るのが楽しみです。今日は何があるかな、といつも思いながら来ています。</p>
        <p class="review-author">— 40代・女性</p>
      </div>
      <div class="review-item">
        <img src="assets/images/icons/icon-quote.png" alt="引用" class="review-quote-icon">
        <p class="review-text">お父さんに選んでもらった肉は、いつも美味しい。</p>
        <p class="review-author">— 30代・男性</p>
      </div>
      <div class="review-item">
        <img src="assets/images/icons/icon-quote.png" alt="引用" class="review-quote-icon">
        <p class="review-text">惣菜が本当に美味しくて、ついつい買いすぎてしまいます。</p>
        <p class="review-author">— 50代・女性</p>
      </div>
    </div>
  </div>
</section>
```

**スタイル：**
- 背景：`--color-base` + `texture-washi.png`（opacity: 0.3）
- `.reviews-list`：デスクトップは3カラム、スマホは1カラム
- `.review-item`：padding: 40px / border: 1px solid `--color-border`
- `.review-quote-icon`：width: 32px / opacity: 0.3 / margin-bottom: 20px
- `.review-text`：游明朝 / 17px / line-height: 2
- `.review-author`：Cormorant Garamond / 13px / letter-spacing: 0.2em / `--color-text-muted`

---

### セクション七：読み物

```html
<section id="articles">
  <div class="section-inner">
    <p class="section-label">READING</p>
    <h2 class="section-title">読み物</h2>
    <div class="divider"><img src="assets/images/icons/icon-divider.png" alt=""></div>
    <div class="articles-list">
      <div class="article-item coming-soon">
        <p class="article-label">INTERVIEW</p>
        <p class="article-title">二代目インタビュー<br>「借金と、肉と、新宮と。」</p>
        <p class="article-status">準備中</p>
      </div>
      <div class="article-item coming-soon">
        <p class="article-label">FIELD</p>
        <p class="article-title">牧場取材<br>「熊野牛が育つ場所へ。」</p>
        <p class="article-status">準備中</p>
      </div>
      <div class="article-item coming-soon">
        <p class="article-label">TABLE</p>
        <p class="article-title">お客様の食卓<br>「届いた日の、夕ごはん。」</p>
        <p class="article-status">準備中</p>
      </div>
    </div>
  </div>
</section>
```

**スタイル：**
- 背景：`--color-base` + `texture-parchment.png`（opacity: 0.2）
- `.articles-list`：デスクトップは3カラム、スマホは1カラム
- `.article-item`：border-top: 1px solid `--color-border` / padding: 32px 0
- `.article-label`：Cormorant Garamond / 12px / letter-spacing: 0.3em / `--color-primary`
- `.article-title`：游明朝 / 20px / line-height: 1.8 / margin: 16px 0
- `.article-status`：Cormorant Garamond / 12px / `--color-text-muted`
- `.coming-soon`：opacity: 0.6

---

### セクション八：通販へ

```html
<section id="ec">
  <div class="section-inner ec-inner">
    <p class="ec-lead">大切な人への贈り物に、もちろん自分のためにも。</p>
    <a href="#" class="ec-btn">
      通販ページはこちら
      <img src="assets/images/icons/icon-arrow.png" alt="→" class="btn-arrow">
    </a>
  </div>
</section>
```

**スタイル：**
- 背景：`--color-primary`（紅）
- テキストカラー：白（#FFFFFF）
- `.ec-inner`：text-align: center / padding: 100px 40px
- `.ec-lead`：游明朝 / 22px / line-height: 2 / margin-bottom: 48px
- `.ec-btn`：display: inline-flex / align-items: center / gap: 12px / border: 1px solid white / padding: 18px 48px / 游明朝 / 18px / letter-spacing: 0.15em / color: white / text-decoration: none
- `.ec-btn:hover`：background: white / color: `--color-primary` / transition: 0.3s
- `.btn-arrow`：width: 20px / filter: invert(1)（白くする）

---

### セクション九：店舗情報

```html
<section id="info">
  <div class="section-inner">
    <p class="section-label">SHOP INFO</p>
    <h2 class="section-title">肉のおくだ</h2>
    <div class="divider"><img src="assets/images/icons/icon-divider.png" alt=""></div>
    <div class="info-list">
      <div class="info-row">
        <img src="assets/images/icons/icon-pin.png" alt="住所" class="info-icon">
        <div>
          <p class="info-label">住所</p>
          <p class="info-value">〒647-0061 和歌山県新宮市三輪崎1219</p>
        </div>
      </div>
      <div class="info-row">
        <img src="assets/images/icons/icon-clock.png" alt="営業時間" class="info-icon">
        <div>
          <p class="info-label">営業時間</p>
          <p class="info-value">10:00 〜 18:00</p>
          <p class="info-value">水・木・金・土</p>
        </div>
      </div>
      <div class="info-row">
        <img src="assets/images/icons/icon-instagram.png" alt="Instagram" class="info-icon">
        <div>
          <p class="info-label">Instagram</p>
          <a href="https://www.instagram.com/okuda1952/" target="_blank" class="info-link">@okuda1952</a>
        </div>
      </div>
    </div>
  </div>
</section>
```

**スタイル：**
- 背景：`--color-dark`（墨）
- テキストカラー：`--color-base`（胡粉）
- `.info-list`：max-width: 560px / 中央寄せ
- `.info-row`：display: flex / align-items: flex-start / gap: 20px / padding: 28px 0 / border-bottom: 1px solid rgba(255,255,255,0.1)
- `.info-icon`：width: 24px / opacity: 0.6 / filter: invert(1) / margin-top: 4px
- `.info-label`：Cormorant Garamond / 12px / letter-spacing: 0.25em / opacity: 0.6 / margin-bottom: 8px
- `.info-value`：游明朝 / 16px / line-height: 1.8
- `.info-link`：color: `--color-base` / text-decoration: underline / text-underline-offset: 4px

---

### フッター

```html
<footer id="footer">
  <p class="footer-copy">© 肉のおくだ · EST. 1952 · SHINGU, WAKAYAMA</p>
</footer>
```

**スタイル：**
- 背景：`--color-dark`
- テキスト：Cormorant Garamond / 12px / letter-spacing: 0.3em / opacity: 0.4 / color: `--color-base`
- text-align: center / padding: 40px

---

## 8. スクロールアニメーション（script.js）

IntersectionObserver を使い、各セクション・各要素がビューポートに入ったときに `.is-visible` クラスを付与する。

```javascript
// 監視対象
const targets = document.querySelectorAll(
  '.story-item, .person-item, .review-item, .article-item, .craft-text-col, .ec-inner, .info-row'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.15 });

targets.forEach(t => observer.observe(t));
```

CSSアニメーション：
```css
.story-item,
.person-item,
.review-item,
.article-item,
.craft-text-col,
.ec-inner,
.info-row {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

---

## 9. グレインオーバーレイ

全画面に固定で重ねるグレインオーバーレイ：

```html
<div class="grain-overlay"></div>
```

```css
.grain-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background-image: url('assets/images/textures/texture-grain.png');
  background-size: 300px 300px;
  opacity: 0.06;
  pointer-events: none;
  z-index: 9999;
}
```

---

## 10. Google Fonts 読み込み

index.html の `<head>` に以下を追加：

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap" rel="stylesheet">
```

---

## 11. section-label / section-title 共通スタイル

```css
.section-label {
  font-family: var(--font-en);
  font-size: 12px;
  letter-spacing: 0.35em;
  color: var(--color-text-muted);
  margin-bottom: 16px;
  display: block;
}

.section-title {
  font-family: var(--font-ja);
  font-size: 40px; /* デスクトップ */
  font-weight: normal;
  letter-spacing: 0.08em;
  line-height: 1.4;
  margin-bottom: 48px;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 28px;
  }
}
```

---

## 12. 完成後の確認ポイント

1. 全9セクションがスクロールで表示されるか
2. hero-bg.png が全画面に表示されているか
3. テクスチャが背景に薄く重なっているか
4. グレインオーバーレイが全体に掛かっているか
5. スクロールアニメーションが動いているか
6. スマホ（375px）でレイアウトが崩れていないか
7. 通販へのCTAボタンのホバーが動くか
8. Instagramリンクが新しいタブで開くか
