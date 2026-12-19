// 日本語カタログ（#147 段階1）＝**文言の型の単一ソース**。
//
// フラットな dot-key（`nav.discover` 等）で名前空間を表す。`as const` で値リテラルを保ち、
// `keyof typeof ja` を MessageKey（全文言キーの union）として t.ts/en.ts が共有する
// ＝キーの取りこぼし・タイポをコンパイル時に検出できる。
//
// 補間は `{name}` プレースホルダ（t.ts が params で置換）。
// ここに無いキーを使うと型エラーになる＝文言の所在をこのファイルに一本化する。
//
// 段階1ではスライス（ヘッダ／ホームのヒーロー／投稿FAB）分だけを移管する。
// 全文言の展開は段階2（#147）で pages/islands へ fan-out する。

export const ja = {
  // 共通ナビ（SiteHeader / SiteFooter）。
  "nav.discover": "みんなの植物",
  "nav.me": "あなたの植物",
  "nav.compose": "投稿する",
  // #525: 窓口（cityHall.map.civic.3.label）と命名統一。「人気ランキング」から改称。
  "nav.ranking": "市勢調査",
  // #525: 住民投票へのフッタ導線（窓口 cityHall.map.civic.0.label と同名）。
  "nav.vote": "住民投票",
  // #164: 市政だよりへのフッタ導線（窓口 cityHall.map.civic.2.label と同名）。
  "nav.gazette": "市政だより",
  "nav.menu.open": "メニューを開く",
  "nav.menu.close": "メニューを閉じる",
  "nav.home.aria": "葉の場 Hanoba トップへ",

  // 共通フッタ（SiteFooter）。
  "footer.nav.aria": "フッターナビゲーション",
  "footer.tagline":
    "架空の植物好き都市ハノーバ（葉の場）を、みんなで育てています。",

  // 一番上へ戻る（ScrollToTop）。
  "scrollToTop.aria": "一番上へ戻る",

  // PWA「ホーム画面に追加」促し（InstallPrompt）。
  "install.title": "ホーム画面に追加",
  "install.ios":
    "共有メニュー {arrow} から「ホーム画面に追加」を選ぶと、アプリのように開けます。",
  "install.tagline": "アプリのように開けます。",
  "install.keySafety": "ホーム画面に追加すると、アカウントの鍵が消えにくくなります。",
  "install.add": "追加",
  "install.later": "あとで",

  // PWA 更新検知時の再起動 overlay（registerUpdate.ts・mypace 方式・#551）。
  "update.restarting": "新しいバージョンがあります。再起動します...",

  // 汎用（複数箇所で共有）。
  "common.close": "閉じる",
  "common.retry": "再試行",

  // 相対時刻（relativeTime・PostCard/PostDetail 等で共有）。
  "time.justNow": "たった今",
  "time.minutesAgo": "{n}分前",
  "time.hoursAgo": "{n}時間前",
  "time.daysAgo": "{n}日前",

  // フィード表示（PostCard・FudaList・VarietyFilter・花/コメント数）。
  "card.photo.zoom": "写真を拡大",
  "card.photos.count": "{n}枚",
  "card.author.profile": "{name} のプロフィール",
  "card.author.profileWithId": "{name}（{id}）のプロフィール",
  "author.unnamed": "旅人",
  "card.readMore": "続きを読む",
  "card.engagement.like": "花を添える",
  "card.engagement.comment": "コメント",
  "reaction.likes.aria": "花 {n}",
  "reaction.comments.aria": "コメント {n}",
  "fuda.search.title": "{label}で探す",
  "filter.remove.aria": "「{tag}」を外す",

  // フィードのグリッド（FeedGrid / DiscoverGrid / MyGrid の読み込み・空・エラー）。
  "feed.error": "フィードを読み込めませんでした。",
  "feed.empty": "まだ投稿がありません。",
  "feed.error.short": "読み込めませんでした。",
  "feed.filter.clear": "絞り込みを解除",
  "feed.tag.empty": "「#{tag}」の投稿はまだありません。",
  // #554: 写真一覧の「もっと見る」（100件上限を過去へ遡って追記する）。打ち止め時はボタンごと消す。
  "feed.loadMore": "もっと見る",
  "feed.loadingMore": "読み込み中…",
  "discover.loading": "「{summary}」を探しています…",
  "discover.empty":
    "「{summary}」の投稿は見つかりませんでした。別の品種で試してみましょう。",

  // あなたの植物（MyGrid・自分の投稿の編集/削除）。
  "my.subject": "あなた",
  "my.empty": "まだ、あなたの植物はありません。",
  "my.edit.aria": "この投稿を編集",
  "my.delete.aria": "この投稿を削除",
  "my.edit.done": "投稿を編集しました（新しい投稿として再投稿しました）。",
  "my.delete.photoUnconfirmed":
    "投稿は削除しましたが、写真の削除を確認できませんでした（数分後に消える場合があります）。",
  "my.delete.failed": "削除できませんでした。時間をおいて再試行してください。",
  "my.firstPost": "最初の1枚を置く",
  "my.loading.sr": "あなたの植物を読み込み中…",
  "my.delete.confirm.q": "写真ごと削除しますか？",
  "my.delete.confirm.note": "（元に戻せません）",
  "my.delete.confirm.yes": "削除",
  "my.delete.confirm.no": "やめる",
  "my.delete.deleting": "削除中…",

  // ホーム（index）ヒーロー。世界観文言＝直訳でなく意訳前提（en.ts 参照）。
  "home.hero.title": "育てて、見せる。",
  "home.hero.lead":
    "植物写真のSNS。Instagram より、早く、簡単に、ひとこと添えて。畑もビカクも実生も、この一画に。",
  "home.hero.sub":
    "ここは Hanōba に置かれた植物のタイムライン。Nostr 全体の植物は{link}へ。",
  "home.hero.sub.link": "みんなの植物",

  // 投稿フローティングボタン（PostFAB）。
  "fab.compose.aria": "投稿する",

  // サイト既定メタ（MainLayout）。
  "site.description":
    "植物写真のSNS。Instagram より、早く、簡単に、ひとこと添えて。",

  // 各ページのメタ（<title> / <meta description>・SEO・OGP）。
  "meta.about.title": "Hanōba とは — 架空の植物都市",
  "meta.about.description":
    "Hanōba は植物写真の SNS。架空の植物好き都市ハノーバを、みんなで育てる場所です。",
  "meta.compose.title": "投稿する — Hanōba",
  "meta.discover.title": "みんなの植物 — Hanōba",
  "meta.discover.description":
    "Nostr 全体の植物（#plantstr）と、Hanōba の投稿をまとめて眺める。",
  "meta.me.title": "あなたの植物 — Hanōba",
  "meta.me.description":
    "あなたが Hanōba に置いた植物の一覧。ここから投稿を削除できます（写真ごと）。",
  // #525: nav.ranking の見出しと命名統一（フッタ・窓口と同じ「市勢調査」）。
  "meta.ranking.title": "市勢調査 — Hanōba",
  "meta.ranking.description":
    "Hanōba の投稿から、いま人気の品種を週次で集計。先週比（↑↓・NEW・RE）つき。",
  "meta.u.title": "市民のプロフィール — Hanōba",
  "meta.u.description":
    "Hanōba の市民の公開プロフィール。置いた植物と活動スタッツ（投稿・写真・育てた品種・居住日数）を眺める。",
  "meta.vote.title": "住民投票 — ハノーバ市役所",
  "meta.vote.description":
    "ハノーバ市役所の住民投票所。品種の並び順・欲しい機能・バグ報告を、掲示板で気軽に。名前は任意。",
  "meta.gazette.title": "市政だより — Hanōba",
  "meta.gazette.description":
    "市長ボタニクス・フォン・ハノーバが記す、市の更新のお知らせ。新しい窓口や機能、表示の改善を市政だよりとしてお届けします。",

  // 各ページ本体のリード文（h1 は既存ナビキーを再利用）。
  "discover.lead":
    "Nostr 全体の植物（#plantstr）と、Hanōba の投稿をまとめて眺めます。",
  "me.lead":
    "あなたが置いた1枚たち。削除すると、投稿と写真がいっしょに消えます。",
  // 原文は2文が改行＋字下げで分かれ JSX が1スペースに畳む＝ここでは半角スペース1つで繋ぐ。
  "ranking.lead":
    "おっほん。ここは市勢調査所だ。諸君の投稿から、いま人気の品種を週ごとに集計しておる。先週との比較（↑↓・NEW・RE）つきだ。諸君の投稿がそのままチャートを動かすのだぞ。",

  // 住民投票ページ（vote・市長ボタニクスの声）。
  "vote.h1": "住民投票",
  "vote.intro":
    "おっほん。ここは住民投票所だ。市政に物申したい諸君、遠慮はいらぬ。名乗らずとも一票は一票。市長が必ず目を通す。",
  "vote.note": "※ 各欄は掲示板です。気軽に書き込めます（名前は任意）。",
  "vote.board.aria": "住民投票 — {title}",
  "vote.board.requests.title": "品種への要望",
  "vote.board.requests.intro":
    "品種に関する願いはすべてここへ。並び順、名簿に無い品種の追加、その他、遠慮はいらぬ。市長が必ず目を通す。",
  "vote.board.features.title": "欲しい機能",
  "vote.board.features.intro":
    "この市にあったらいい仕組みを請願せよ。市長が善処する（かもしれない）。",
  "vote.board.bugs.title": "バグ報告",
  "vote.board.bugs.intro":
    "市の不具合を見つけたら、ここへ。直ちに修繕隊を送る。",

  // 市民レベルの表示名（citizen.ts）。#525 で「旅人/市民」の二値表示に統一（数字付き Ln は表示しない）。
  "citizen.level.traveler": "旅人",
  "citizen.level.citizen": "市民",

  // 活動スタッツ節（CitizenStats・#272）。見出しの主語 {subject} は自分=あなた/他人=表示名。
  "stats.subject.default": "この市民",
  "stats.activity.heading": "{subject}の活動",
  "stats.posts.label": "投稿",
  "stats.posts.unit": "件",
  "stats.photos.label": "写真",
  "stats.photos.unit": "枚",
  "stats.varieties.label": "品種",
  "stats.varieties.unit": "種",
  "stats.tenure.label": "居住",
  "stats.tenure.unit": "日",
  "stats.varieties.grown": "育てた品種",
  "stats.variety.filterTitle": "{label} でみんなの植物を絞る",
  // 育てた品種の横ページング（#388・手帳スワイプ＋ぼかしページ遷移・10 件/ページ）。
  "stats.varieties.pager.aria": "育てた品種のページめくり",
  "stats.varieties.pager.prev": "前のページ",
  "stats.varieties.pager.next": "次のページ",
  "stats.varieties.pager.indicator": "{page} / {total}",

  // 緑の総面積（GreenArea・#310/#344/#387）。{subject}=主語・{equivalent}=緑100%換算枚数。
  "green.heading": "{subject}が街に足した緑",
  "green.cumulative.label": "緑100%の写真換算",
  "green.cumulative.value": "約{equivalent}枚分",
  "green.measuring": "（緑を計測中…）",

  // 撮影の草（ActivityHeatmap・#272）。連続記録は {n} を別途数値 span で出すので語のみ。
  "activity.heading": "撮影の草",
  "activity.heading.note": "（直近{weeks}週）",
  "activity.streak.current": "現在の連続",
  "activity.streak.longest": "最長",
  "activity.streak.days": "日",
  "activity.legend.low": "少",
  "activity.legend.high": "多",

  // 他人の公開プロフィール島（UserProfile・#272）。
  "profile.subject.default": "市民",
  "profile.subject.withId": "{name}（{id}）",
  "profile.notFound": "この市民のプロフィールが見つかりませんでした。",
  "profile.toDiscover": "みんなの植物へ",
  "profile.isMe": "これはあなたの公開プロフィールです（あなたの植物へ）",
  "profile.favorites": "好きな品種",
  "profile.loading.sr": "この市民の植物を読み込み中…",
  "profile.empty": "まだ、この市民の植物はありません。",

  // 投稿コンポーザー（Composer・島ルート・#147 段階2）。
  // アカウント名の促し（Composer→AccountName へ渡す promptLabel）。
  "compose.account.prompt": "はじめまして。ハンドルネームは？",
  // 写真セクション（見出し・枚数・上限案内・サムネ alt・並べ替え）。
  "compose.photos.heading": "写真",
  "compose.photos.count": "{count}/{max}枚",
  "compose.photos.limitNotice":
    "写真は4枚までです。追加できる分だけ追加しました。",
  "compose.photos.thumbAlt": "{n}枚目",
  "compose.reorder.left.aria": "選択中の写真を左へ移動",
  "compose.reorder.left": "左へ",
  "compose.reorder.right.aria": "選択中の写真を右へ移動",
  "compose.reorder.right": "右へ",
  "compose.reorder.counter": "{index}枚目 / 全{total}枚",
  // フィルタ節（Composer の見出し）。
  "compose.undo": "1手戻す",
  "compose.undo.aria":
    "直前の画像編集（角度・フィルタ・クロップ・撮影日）を1手戻す",
  "compose.filter.heading": "フィルタ",
  // 撮影日節（#324）。
  "compose.shotDate.heading": "撮影日",
  "compose.shotDate.auto": "自動抽出しました。",
  "compose.shotDate.input.aria": "この写真の撮影日",
  "compose.shotDate.exclude": "撮影日を含めない",
  // 不足理由＋送信ボタン群。
  "compose.shortfall.name": "ユーザー名",
  "compose.shortfall.photo": "写真",
  "compose.shortfall.caption": "ひとこと",
  "compose.shortfall.lead": "あと ",
  "compose.shortfall.trail": "を入れると投稿できます",
  "compose.action.removeOne": "この写真を外す",
  "compose.action.resetImage": "写真を選び直す",
  "compose.submit.uploading": "写真を送信中 {done}/{total}",
  "compose.submit.publishing": "投稿中…",
  "compose.submit": "投稿する",
  // 投稿の結果メッセージ（done / error）。
  "compose.done": "投稿しました。あなたの植物へ移動します…",
  // 初投稿直後の nsec バックアップ念押し（#558 Layer2）。警告文は account.profile.nsec.* を再利用する。
  "compose.nsecPrompt.title": "鍵を控えておきましょう",
  "compose.nsecPrompt.body":
    "投稿できました。このアカウントは、この端末に保存された鍵だけで成り立っています。鍵を控えておかないと、端末を変えたりブラウザのデータが消えたとき、二度と戻せません。",
  "compose.nsecPrompt.restoreHint": "別の端末で使うときや復元するときは、この鍵（nsec）を貼り付けます。",
  "compose.nsecPrompt.saved": "控えました",
  "compose.nsecPrompt.later": "あとで",
  "compose.error.notConfirmed":
    "投稿を確認できませんでした。電波の良いところでもう一度お試しください（下書きは残っています）。",
  "compose.error.generic": "投稿に失敗しました。",
  "compose.error.imageLoad": "画像の読み込みに失敗しました。",

  // CropFrame（クロップ枠・回転・#314）。
  "crop.image.alt": "クロップ対象の写真",
  "crop.rotate.label": "回転",
  "crop.rotate.left90.aria": "写真を左に90度回転",
  "crop.rotate.left90": "左90°",
  "crop.rotate.fineLeft.aria": "0.5度 左へ",
  "crop.rotate.fineRight.aria": "0.5度 右へ",
  "crop.rotate.slider.aria": "角度の微調整（0.5度きざみ）",
  "crop.rotate.right90.aria": "写真を右に90度回転",
  "crop.rotate.right90": "右90°",
  "crop.dragHint": "枠をドラッグして位置を決めてください。",

  // CaptionInput（一言入力・ハッシュタグ補完・#165）。
  "caption.label": "ひとこと",
  "caption.placeholder":
    "株のこと。ひとことでも、じっくりでも。#アガベ のようにタグも。",
  "caption.suggest.aria": "ハッシュタグ候補",

  // FilterChips（フィルタ強度チップ・#171）。
  "filter.strength.none": "なし",
  "filter.strength.weak": "弱",
  "filter.strength.medium": "中",
  "filter.strength.strong": "強",
  "filter.group.aria": "フィルタを重ねる",
  "filter.chip.aria": "{name}（{strength}）",

  // ImagePicker（画像の選択・撮影/アルバム・#29）。
  "picker.shoot": "撮影",
  "picker.album": "アルバム",
  "picker.hint":
    "植物の写真を撮るか、アルバムから選んでください。最大4枚まで。",
  "picker.error.notImage":
    "画像ファイルを選んでください（動画は投稿できません）。",
  "picker.error.limit": "写真は4枚までです。",
  "picker.add.aria": "写真を追加",
  "picker.camera.aria": "カメラで撮影",
  "picker.gallery.aria": "アルバムから選ぶ",

  // TagPicker（タグピッカー・ドリルダウン・検索・#22/#312）。
  "tag.heading.filter": "品種で絞る",
  "tag.heading.compose": "タグを選ぶ",
  "tag.fromPlants": "植物から選ぶ",
  "tag.breadcrumb.root": "植物",
  "tag.group.recent": "最近使った",
  "tag.group.popular": "人気",
  "tag.overflow.button": "その他",
  "tag.overflow.aria": "{label}のその他のタグ",
  "tag.overflow.count": "{label}（ほか{n}件）",
  "tag.overflow.dialog.aria": "{label}のタグ一覧",
  "tag.overflow.close.aria": "タグ一覧を閉じる",
  "tag.request": "この植物が無い → 追加をリクエスト",
  "tag.back.aria": "一つ前に戻る",
  "tag.back": "‹ 戻る",
  "tag.close.aria": "ドリルダウンを閉じる",
  "tag.search.aria": "タグを検索",
  "tag.search.placeholder": "品種・属を検索（例: チタノタ）",
  "tag.dict.loading": "辞書を読み込み中…",
  "tag.dict.error": "辞書を読み込めませんでした。もう一度お試しください。",
  "tag.noResults": "該当なし",
  "tag.category.label": "カテゴリ",
  "tag.useFreeform": "そのまま #{tag} を使う",
  "tag.useCategory": "#{label} をこのまま使う",
  "tag.useGenus": "#{name} をこのまま使う",

  // アカウント名（AccountName・表示/編集/nsec 取り込み・#28/#22/#92/#104）。
  "account.handle.unset": "ハンドルネーム 未設定",
  "account.name.clear": "入力をクリア",
  "account.name.import.label": "お持ちのアカウントで続ける",
  "account.name.import.placeholder": "nsec1… を貼り付け",
  "account.name.import.aria": "nsec 秘密鍵",
  "account.name.import.error.invalid":
    "nsec が正しくありません。`nsec1…` を貼り付けてください。",
  "account.name.import.help":
    "mypace 等で使っているアカウントで続けられます。情報はこの端末にだけ保存されます。",
  "account.name.import.cancel": "やめる",
  "account.name.import.submitting": "確認中…",
  "account.name.import.submit": "続ける",
  "account.name.edit.placeholder": "ハンドルネーム（あとで変えられます）",
  "account.name.edit.aria": "ハンドルネーム",
  "account.name.edit.save": "保存",
  "account.name.edit.hint":
    "ハンドルネームを決めると、見るだけでなく投稿できます。",
  "account.name.edit.haveAccount": "すでにアカウントをお持ちですか？",
  "account.name.edit.newAccountNotice":
    "以前このアプリを使っていた人は、先に「すでにアカウントをお持ちですか？」から nsec を入れてください。名前だけ決めて進むと、新しいアカウントになります。",
  "account.name.set": "ハンドルネームを設定",
  "account.name.change": "ハンドルネームを変更",
  "account.name.changeAccount": "アカウントを変更",

  // プロフィール編集（ProfileEditor・アイコン/自己紹介/サイト/秘密鍵・#35/#104/#188/#213）。
  "account.profile.heading": "プロフィール",
  "account.profile.sub": "アイコン・自己紹介・サイト",
  "account.profile.edit": "編集",
  // 名前未登録時はトグルを disabled にし、この案内を近くに出す（#525）。
  "account.profile.editHint": "先にハンドルネームを登録してください。",
  "account.profile.icon.label": "アイコン",
  "account.profile.icon.uploading": "アップロード中…",
  "account.profile.icon.pick": "画像を選ぶ",
  "account.profile.icon.remove": "削除",
  "account.profile.icon.urlPlaceholder": "または画像 URL を貼る（https://…）",
  "account.profile.icon.urlAria": "アイコン画像 URL",
  "account.profile.icon.uploadError":
    "画像をアップロードできませんでした。時間をおいて再試行してください。",
  "account.profile.about.label": "自己紹介",
  "account.profile.about.placeholder": "育てている植物のこと、好きな品種など",
  "account.profile.sites.label": "サイト・SNS",
  "account.profile.sites.hint":
    "拡大写真の著者欄にアイコンで並びます。各人が自分のサイトへ誘導できます。",
  "account.profile.sites.urlPlaceholder": "https://…",
  "account.profile.sites.urlAria": "サイト {n} の URL",
  "account.profile.sites.clearAria": "サイト {n} をクリア",
  "account.profile.sites.moveUpAria": "サイト {n} を上へ",
  "account.profile.sites.moveDownAria": "サイト {n} を下へ",
  "account.profile.sites.removeAria": "サイト {n} を削除",
  "account.profile.sites.add": "＋ サイトを追加",
  "account.profile.nameMissing": "先に上でハンドルネームを設定してください。",
  "account.profile.saved": "保存しました。",
  "account.profile.saveError": "保存できませんでした（端末には保存済み）。",
  "account.profile.saving": "保存中…",
  "account.profile.save": "保存",
  "account.profile.nsec.label": "秘密鍵（バックアップ）",
  // 原文は2文が改行＋字下げで分かれ JSX が1スペースに畳む＝ここでは半角スペース1つで繋ぐ。
  "account.profile.nsec.warning":
    "この鍵を控えておかないと、端末を変えたりブラウザのデータを消すと二度と戻せません。 また、この鍵を知られると、あなたの投稿をすべて操作されます。人に見せたり貼り付けたりしないでください。",
  "account.profile.nsec.codeAria": "秘密鍵（nsec）",
  "account.profile.nsec.hideAria": "秘密鍵を隠す",
  "account.profile.nsec.showAria": "秘密鍵を表示する",
  "account.profile.nsec.hide": "隠す",
  "account.profile.nsec.show": "表示",
  "account.profile.nsec.copyAria": "秘密鍵をコピーする",
  "account.profile.nsec.copy": "コピー",
  "account.profile.nsec.copied": "コピーしました",

  // 好きな品種ピッカー（FavoriteVarietyPicker・#141）。多くは tag.* / profile.* を再利用。
  "account.favorites.hint":
    "プロフィールに並びます。同じ品種が好きな人と見つけ合えます。",
  "account.favorites.removeAria": "{name} を好きな品種から外す",
  "account.favorites.search.aria": "品種を検索",
  "account.favorites.dict.empty": "—",
  "account.favorites.useFreeform": "そのまま「{freeform}」を追加",

  // 投稿詳細モーダル（PostDetail・#147 段階2）。著者プロフィール aria は card.author.profile を再利用。
  "detail.dialog.aria": "投稿の詳細",
  "detail.photo.alt": "{caption} {n}枚目",
  "detail.photo.prev": "前の写真",
  "detail.photo.next": "次の写真",
  "detail.photo.goto": "{n}枚目を表示",
  "detail.fuda.heading": "この投稿の植物",
  // 翻訳ボタン（#385・PostDetail のみ・caption を閲覧言語へオンデマンド翻訳・on-device 無料）。
  "detail.translate": "翻訳",
  "detail.translate.original": "原文を表示",
  "detail.translate.busy": "翻訳中…",
  // 投稿詳細の花ボタン（#537・トグル化）。取得中はこの語を {n} に差す。
  "detail.likes.loading": "取得中",
  "detail.likes.like.label": "花を添える",
  "detail.likes.unlike.label": "花を添えた",
  // 未反応／反応済みでボタンの aria-label を出し分ける（押すとどうなるかを伝える）。
  "detail.likes.like.aria": "花 {n}（押すと花を添える）",
  "detail.likes.unlike.aria": "花 {n}（花を添えています。もう一度押すと取り消す）",
  "detail.likes.sending": "花を添えています",
  "detail.likes.unsending": "花を取り下げています",
  "detail.likes.error": "花を添えられませんでした。もう一度お試しください。",
  "detail.likes.unlike.error": "花を取り下げられませんでした。もう一度お試しください。",
  "detail.share.aria": "X でシェア",
  "detail.share.split.aria": "X でシェア（分割）",
  "detail.share.whole": "全文",

  // コメント欄（CommentSection・#142/#147 段階2）。
  "comment.section.aria": "コメント",
  "comment.heading": "コメント",
  "comment.sort.toNew": "新しい順に並べ替える",
  "comment.sort.toOld": "古い順に並べ替える",
  "comment.sort.old": "古い順",
  "comment.sort.new": "新しい順",
  "comment.loading": "読み込み中…",
  "comment.error.submit":
    "コメントを送れませんでした。少し待って試してください。",
  "comment.error.remove": "コメントを削除できませんでした。",
  "comment.empty": "まだコメントはありません",
  "comment.delete.aria": "このコメントを削除",
  "comment.delete.label": "削除",
  "comment.delete.confirm.q": "削除しますか？",
  "comment.delete.confirm.no": "やめる",
  "comment.deleting": "削除中…",
  "comment.input.aria": "コメントを入力",
  "comment.input.clear": "コメントをクリア",
  "comment.input.placeholder": "コメントを書く…",
  "comment.submit": "コメント",
  "comment.submit.posting": "投稿中…",

  // 投稿の編集（EditPost・#300/#147 段階2）。閉じる aria は common.close、サムネ alt は compose.photos.thumbAlt を再利用。
  "edit.dialog.aria": "投稿を編集",
  "edit.heading": "投稿を編集",
  "edit.caption.label": "本文",
  "edit.caption.placeholder": "一言（#タグも本文に書けます）",
  "edit.error": "編集できませんでした。時間をおいて、もう一度試してください。",
  // 確認文は <strong> を挟むため断片キーに分解（ja の素のテキストはバイト一致を保つ）。
  "edit.confirm.lead": "編集すると",
  "edit.confirm.repost": "新しい投稿として再投稿",
  "edit.confirm.mid": "され、",
  "edit.confirm.has.prefix": "この投稿の",
  "edit.confirm.has.counts": "花 {likes}・コメント {comments}",
  "edit.confirm.has.suffix": "は引き継がれません。",
  "edit.confirm.none": "元の投稿に付いた花・コメントは引き継がれません。",
  "edit.confirm.q": "よろしいですか？",
  "edit.back": "もどる",
  "edit.confirm.submit": "編集して再投稿",
  "edit.cancel": "やめる",
  "edit.saving": "再投稿中…",
  "edit.update": "更新する",

  // 人気ランキング島（RankingBoard・#162/#147 段階2）。SciName/件数は別途。NEW/RE/—/↑↓ は記号扱い。
  "ranking.board.loading": "読み込み中…",
  "ranking.board.error": "ランキングを読み込めませんでした。",
  "ranking.board.reload": "再読み込み",
  "ranking.board.empty": "まだランキングを出すほどの投稿が集まっていません。",
  "ranking.board.firstPost": "最初の一鉢を投稿する",
  "ranking.board.demo":
    "開発プレビュー（?demo）— 合成データです。実際の投稿ではありません。",
  "ranking.board.firstWeek":
    "今週が集計の最初の週です。先週との比較（↑↓）は来週から表示されます。",
  "ranking.board.count.unit": "件",
  "ranking.board.chart.loading": "グラフを読み込み中…",
  // 行の読み上げ要約（DeltaBadge の意味語）。aria-label の組み立てに使う。
  "ranking.board.delta.new": "新登場",
  "ranking.board.delta.re": "再登場",
  "ranking.board.delta.same": "順位変わらず",
  "ranking.board.delta.up": "{by}ランクアップ",
  "ranking.board.delta.down": "{by}ランクダウン",
  // 行全体の読み上げ要約（順位・学名・件数・先週比・#459＝学名のみ）。
  "ranking.board.rowSummary": "{rank}位 {sci} {count}件 {delta}",

  // 途中経過チャート（RankRunChart・#162/#261/#147 段階2）。canvas/凡例は装飾、説明は aria/figcaption。
  "ranking.chart.sparse": "推移グラフは週が2つ以上たまると表示されます。",
  "ranking.chart.caption":
    "途中経過（変動）— 週ごとの投稿数の推移。詳しい順位は上の表をご覧ください。",
  "ranking.chart.summary":
    "上位品種（{names}）の週ごとの投稿数の推移グラフ。詳しくは上の表を参照。",

  // 人ごとに「フィードで減らす」コントロール（DilutionControl・#138/#147 段階2）。{name}=著者名・{n}=減量。
  "dilution.stop.none": "なし",
  "dilution.trigger.idle": "{name}さんの表示を調整",
  "dilution.trigger.active": "{name}さんを 1/{n} に減らし中",
  "dilution.heading": "{name}さんの投稿をフィードで減らす",
  "dilution.slider.aria": "{name}さんの投稿をフィードで減らす量",

  // 入力部品の共通文言（ResizableTextarea / ClearableInput・#188/#98）。account.name.clear と同義だが部品ごとに保持。
  "input.clear": "入力をクリア",
  "input.resizeHandle.aria": "入力欄の高さを調整",

  // フィード読み込み中スケルトン（FeedSkeleton・#99）。視覚は飾り、読み上げ向け status のみ文言。
  "feed.skeleton.loading.sr": "植物を読み込み中…",

  // ヘッダ/フッタの /about ラベル（aboutLabel.ts・#262）。訪問者＝世界観の入口／市民＝自分の本。
  "about.label.visitor": "Hanōba とは",
  "about.label.citizen": "市民手帳",

  // ハノーバ市民手帳（cityHall.ts / CityHallBook・#163）。市長ボタニクス・フォン・ハノーバの声で語る「本」。
  "cityHall.book.title": "ハノーバ市民手帳",
  "cityHall.mayor.name": "ボタニクス・フォン・ハノーバ",
  "cityHall.mayor.shortName": "ボタニクス",
  // P1 移住案内（市長の歓迎の辞）。
  "cityHall.welcome.title": "移住案内",
  "cityHall.welcome.0":
    "おっほん。ハノーバ市長、ボタニクス・フォン・ハノーバである。ようこそ、緑の市へ。",
  "cityHall.welcome.image.alt": "緑に包まれたハノーバ市の俯瞰",
  "cityHall.welcome.1":
    "わが市に土地代はない。植物を育てている限り、区画は永久に無料で諸君のものだ。やることはただ一つ——正方形の区画にあなたの一鉢を植え、ひとこと添える。それだけで、あなたも立派な市民だ。写真は植物に限る（人もペットも、よその街でやりたまえ）。",
  "cityHall.welcome.2":
    "市の沿革も、条文も、品評会も、すべてこの市役所からご覧になれる。さあ、移住の手続きを。好きな呼び名をひとつ決めれば、それで完了だ。本名は要らぬ——諸君が諸君であればよい。",
  "cityHall.welcome.3":
    "※ ハノーバは植物専用の写真SNSです。正方形の写真1枚＋ひとこと、植物だけ。名前を登録すると投稿できます。",
  // P2 街の地図（図鑑の早期ご褒美ページ・#469）。名所（ランドマーク）を読み物に、末尾に「市政の窓口」strip。
  "cityHall.map.title": "街の地図",
  "cityHall.map.lead":
    "おっほん。我が市の地図である。ハノーバは一枚の葉のごとく、葉脈川（はみゃくがわ）に沿って広がっておる。",
  "cityHall.map.landmark.0.name": "葉脈川",
  "cityHall.map.landmark.0.text":
    "市の背骨。すべての区画は、この川の葉脈から水を分け合う。",
  "cityHall.map.landmark.1.name": "正方形の区画",
  "cityHall.map.landmark.1.text":
    "初代市長が定めた決まり。どの庭も等しく四角い。大きな庭も小さな庭も、市にとっては等しく宝だ。",
  "cityHall.map.landmark.2.name": "市役所",
  "cityHall.map.landmark.2.text": "諸君が今いる場所。市政の窓口は、この下に。",
  "cityHall.map.note":
    "市章と特産の品は、後ろの頁に記した。地図とあわせ、諸君の散策に役立てたまえ。",
  "cityHall.map.placeholder": "地図 製作中",
  "cityHall.map.civic.heading": "市政の窓口",
  "cityHall.map.civic.0.label": "住民投票",
  "cityHall.map.civic.1.label": "品評会（コンテスト）",
  "cityHall.map.civic.2.label": "市政だより",
  // 市勢調査（ランキング機能・#162）の窓口項目（#525・フッタ nav.ranking と命名統一）。
  "cityHall.map.civic.3.label": "市勢調査",
  "cityHall.map.comingSoon": "近日開庁",
  "cityHall.districts.title": "地区案内",
  "cityHall.districts.lead":
    "おっほん。植物の好みが違えば、住みよい土地も違う。諸君の一鉢にふさわしい町を案内しよう。",
  "cityHall.districts.0.name": "温室街",
  "cityHall.districts.0.text":
    "観葉植物と蘭のための、光と湿り気に満ちたガラスの街。",
  "cityHall.districts.0.note": "朝はガラス越しの光を読み、昼には霧吹きの音が通りを満たす。",
  "cityHall.districts.1.name": "畑地区",
  "cityHall.districts.1.text":
    "野菜と香草の正方形区画が、葉脈川の水を分け合う。",
  "cityHall.districts.1.note": "水路を開く時刻は隣の畝と相談する。収穫籠は東屋で分け合うのが習わしだ。",
  "cityHall.districts.2.name": "果樹の丘",
  "cityHall.districts.2.text":
    "柑橘と実のなる木々が並び、季節ごとに花と香りが変わる丘。",
  "cityHall.districts.2.note": "坂の上ほど風が通る。花の季節には受粉を、実りの季節には収穫を助け合う。",
  "cityHall.districts.3.name": "実生横丁",
  "cityHall.districts.3.text":
    "種と芽を愛する者が集う細い路地。小さな鉢ほど大きな未来を持つ。",
  "cityHall.districts.3.note": "軒先の札には播種日を記す。余った種は、路地の交換箱へ。",
  "cityHall.districts.4.name": "世話通り",
  "cityHall.districts.4.text":
    "植替え、剪定、水やりの知恵が行き交う、市民共有の苗場。",
  "cityHall.districts.4.note": "作業台と道具は共同物。弱った鉢を持ち寄れば、誰かの知恵が手を差し伸べる。",
  // P3 沿革（年表・遊び）。冒頭は市長の前口上（全ページ共通・#469 変更B）。
  "cityHall.guide.vista": "街の全景",
  "cityHall.guide.landmarks": "葉脈川と名所",
  "cityHall.guide.crest": "市章",
  "cityHall.guide.crest.text": "生成りの地、二本の緑の柱、一本のピンクの横棒。市名の頭文字 H を図案化した、ハノーバの市旗であり市章である。",
  "cityHall.guide.specialties": "特産物",
  "cityHall.guide.specialties.text": "観葉植物、畑の実り、果樹、種と芽、そして世話の道具。五地区の誇りをここに記す。",
  "cityHall.nav.jumpBack": "5ページ戻る",
  "cityHall.nav.jumpForward": "5ページ進む",
  "book.nav.first": "最初のページ",
  "book.nav.last": "最後のページ",
  "cityHall.nav.toc": "目次",
  "cityHall.chronicle.title": "沿革",
  "cityHall.chronicle.lead":
    "おっほん。我が市の来し方を、少し語らせてもらおう。",
  "cityHall.chronicle.entry.0.era": "第一年 春",
  "cityHall.chronicle.entry.0.text":
    "初代市長ボタニクス・フォン・ハノーバ、荒れ地に最初の一鉢を植える。芽が出た日を、市の誕生とする。",
  "cityHall.chronicle.entry.1.era": "第一年 夏",
  "cityHall.chronicle.entry.1.text":
    "市長、「雑草という植物は無い」と布告。優劣をつける条例の制定を永久に禁ずる。",
  "cityHall.chronicle.entry.2.era": "第一年 秋",
  "cityHall.chronicle.entry.2.text":
    "葉脈川（はみゃくがわ）の水、初めて温室街を潤す。",
  "cityHall.chronicle.entry.3.era": "第一年 冬",
  "cityHall.chronicle.entry.3.text":
    "区画はすべて正方形と定められる。理由は「美しいから」とのみ記録される。",
  "cityHall.chronicle.note": "市民が増えるたび、この年表は書き足される。",
  // P4 市の条文（ハノーバ市憲章・各条に市長解説）。冒頭は市長の前口上（全ページ共通・#469 変更B）。
  "cityHall.ordinance.title": "市の条文",
  "cityHall.ordinance.lead":
    "おっほん。これが我が市の憲章だ。堅苦しいが、どれも植物のための決まりである。",
  "cityHall.ordinance.0.article": "第一条（土地）",
  "cityHall.ordinance.0.text":
    "ハノーバ市の土地代は、植物を育てている限り、無料とする。",
  "cityHall.ordinance.0.commentary":
    "育てる意志こそが地代だ。水をやり、葉を見つめる——それで諸君は十分に納めている。",
  "cityHall.ordinance.1.article": "第二条（区画）",
  "cityHall.ordinance.1.text":
    "一つの区画には、正方形の写真一枚と、ひとことを添えるものとする。",
  "cityHall.ordinance.1.commentary":
    "区画は正方形に限る。なぜか？ 美しいからだ。理由は以上である。",
  "cityHall.ordinance.2.article": "第三条（住民）",
  "cityHall.ordinance.2.text": "名を名乗った者を、市民とみなす。",
  "cityHall.ordinance.2.commentary":
    "名乗りは移住届だ。本名である必要はない。諸君が諸君であればよい。",
  "cityHall.ordinance.3.article": "第四条（平等）",
  "cityHall.ordinance.3.text":
    "市は、すべての植物を等しく愛する。雑草という名の植物は、当市には存在しない。",
  "cityHall.ordinance.3.commentary":
    "日陰の苔も、軒先の多肉も、みな市の宝。優劣をつける条例は、永久に制定しない。",
  "cityHall.ordinance.4.article": "第五条（写真）",
  "cityHall.ordinance.4.text": "当市に掲げる写真は、植物のものに限る。",
  "cityHall.ordinance.4.commentary":
    "人もペットも、それぞれの街で輝けばよい。ここは植物の市だ。",
  // レベル昇格時に小さく添える市長のひとこと（味付け）。
  "cityHall.flavor.citizen": "移住、確かに受理した。ようこそ、市民諸君。",
  "cityHall.flavor.tenured":
    "おっほん。諸君はもう、市の古い友人だ。奥の間を開けておいた。",
  // CityHallBook の UI クローム（肖像脇の呼び名・めくり操作・ページ表示）。
  "cityHall.mayorTitle": "{name}市長",
  "book.nav.aria": "ページめくり",
  "book.nav.prev": "前のページ",
  "book.nav.prev.label": "前",
  "book.nav.next": "次のページ",
  "book.nav.next.label": "次",
  "book.nav.indicator": "{page} / {total}",

  // 市政だより（gazette.ts / GazetteBook・#164）。市長ボタニクス・フォン・ハノーバが執筆した体裁の
  // 静的な更新履歴（リリースノート）。市民手帳と同じ本ページャー（BookPager）を使う。
  // 記事は最古→最新で採番し、保存位置の無い初回だけ最終ページ（最新）を開く（#533）。
  "gazette.book.title": "ハノーバ市政だより",
  // 記事0: 市民手帳の全面改訂（#137）。
  "gazette.articles.0.heading": "市民手帳、全面改訂",
  "gazette.articles.0.body.0":
    "おっほん。市民手帳を全面改訂した。地区ごとの案内、街の沿革、市の条文——旅の途中で諸君が知りたくなるものを、すべて一冊にまとめ直したのだ。",
  "gazette.articles.0.body.1":
    "手にとってめくれば、ハノーバの成り立ちも決まりごとも一目でわかる。もう迷うことはない。",
  "gazette.articles.0.closing": "旅の道連れとして、どうかこの一冊を携えてくれたまえ。",
  "gazette.articles.0.link.0.label": "市民手帳を開く",
  // 記事1: 表示言語の多言語対応（#147）。
  "gazette.articles.1.heading": "表示言語、世界へ開く",
  "gazette.articles.1.body.0":
    "おっほん。ハノーバの表示言語を英語既定に切り替え、多言語対応を本格的に始動した。切替はどのページからでもできる。",
  "gazette.articles.1.body.1":
    "言葉が違えど、育てる心はひとつ。世界中の植物好きを迎えるのが、我が市の器量というものだ。",
  "gazette.articles.1.closing": "遠くから来た友も、諸君同様に歓迎する。",
  // 記事2: 住民投票・市勢調査の開庁（#160・#162）。
  "gazette.articles.2.heading": "市政の窓口、ふたつ開庁",
  "gazette.articles.2.body.0":
    "おっほん。住民投票所と、品種の勢いを見る窓口を開いた。前者では諸君の声を、後者ではこの街で今どの品種が伸びているかを確かめられる。",
  "gazette.articles.2.body.1":
    "市民の声と品種の動向、双方を市政に映す仕組みが、これでようやく整った。",
  "gazette.articles.2.closing": "諸君の一票も、育ての勢いも、余さず見ておるぞ。",
  "gazette.articles.2.link.0.label": "住民投票へ",
  "gazette.articles.2.link.1.label": "市勢調査へ",
  // 記事3（最古）: 「あなたの植物」画面の名前+プロフィール統合（#104）。
  "gazette.articles.3.heading": "「あなたの植物」を一枚の札に",
  "gazette.articles.3.body.0":
    "おっほん。「あなたの植物」の画面を改め、名前とプロフィールを一枚の札にまとめた。",
  "gazette.articles.3.body.1":
    "自分がどんな市民であるか、この一枚を見るだけでわかるようにしたのだ。",
  "gazette.articles.3.closing": "諸君の札も、きっと誇らしい一枚になっておろう。",
  "gazette.articles.3.link.0.label": "あなたの植物を見る",
  // 記事4: 花リアクション・コメント解禁（#529/#530/#142/#537）。
  "gazette.articles.4.heading": "花を贈り、言葉を交わす",
  "gazette.articles.4.body.0":
    "おっほん。投稿には黄色い花を添えられるようにし、ひとことの言葉を添えられるようにもした。花はもう一度触れれば取り下げられる——気が変わっても、市長は咎めん。",
  "gazette.articles.4.body.1":
    "誰かの鉢に心を寄せ、言葉を交わす。それもまた、この街の育ての営みのひとつだ。",
  "gazette.articles.4.closing": "諸君の花も言葉も、余さず育ての糧となろう。",
  "gazette.articles.4.link.0.label": "みんなの植物を見る",
  // 記事5（最新）: 「もっと見る」で100件上限の先まで見られるようになった（#554）。
  "gazette.articles.5.heading": "見渡せる鉢を、もっと先まで",
  "gazette.articles.5.body.0":
    "おっほん。これまでは、一度に見渡せる鉢が百までであった。百鉢目より奥に眠っていた諸君の育てを、市長はずっと気にかけておった。",
  "gazette.articles.5.body.1":
    "そこで、三つの窓——表口、みんなの植物、あなたの植物——のいずれにも「もっと見る」を据えた。押せば、さらに奥の鉢まで歩いて行ける。",
  "gazette.articles.5.closing": "諸君の育てた鉢は、一つも忘れておらぬ。奥までしかと見て参れ。",
  "gazette.articles.5.link.0.label": "みんなの植物を見る",
  "gazette.articles.5.link.1.label": "あなたの植物を見る",
} as const;

/** 全文言キーの union（ja を単一ソースに型を導出する）。 */
export type MessageKey = keyof typeof ja;
