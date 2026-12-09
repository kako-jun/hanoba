// Nostr 関連の定数。リレー・タグ・アップロード先を一元管理する。

/** 検索（NIP-50 全文検索）に使うリレー。本文ハッシュタグの集約に使う（読み取りは #3/#4）。 */
export const SEARCH_RELAYS = ["wss://search.nos.today"] as const;

/**
 * アーカイブリレー（#567）。t=hanoba / t=mypace 付きの投稿と、その著者の kind:0 だけを保管する。
 * **publish 専用**（読み取りには使わない）。NIP-09 の kind:5 は `t` タグが無く `OK false "blocked: ..."` で
 * 拒否され、アーカイブ側には元投稿が残る。読みに使うと、削除・編集で消したはずの旧投稿がフィードに復活するため
 * GENERAL_RELAYS（読み出し）には入れない。拒否は publish が Promise.any なので他の1本が OK なら無視される。
 * 共有リンクのヒント（HINT_RELAYS）にも含めない。
 */
export const ARCHIVE_RELAYS = ["wss://nostr-keep-relay.kako-jun.workers.dev"] as const;

/** 一般の publish / subscribe 用リレー。 */
export const GENERAL_RELAYS = [
  "wss://relay.damus.io",
  "wss://nos.lol",
  "wss://nostr.mom",
  "wss://nostr.oxtr.dev",
  "wss://yabu.me",
  "wss://relay.nostr.wirednet.jp",
] as const;

/**
 * nevent（共有リンク）に添えるリレーヒント。実データがあり安定して引けるリレーを選ぶ
 * （GENERAL_RELAYS の先頭は damus が 503・nos.lol は投稿が少なく、ヒントに向かない。#565）。
 */
export const HINT_RELAYS = ["wss://nostr.mom", "wss://yabu.me"] as const satisfies readonly (typeof GENERAL_RELAYS)[number][];

/** 全リレー（検索＋アーカイブ＋一般）。publish はここ全体へ送る。 */
export const RELAYS = [...SEARCH_RELAYS, ...ARCHIVE_RELAYS, ...GENERAL_RELAYS];

/** mypace タイムライン出現の必須タグ値。 */
export const TAG_MYPACE = "mypace";

/** hanoba フィードの絞り込みタグ値。 */
export const TAG_HANOBA = "hanoba";

/** Nostr 全体の植物界隈（#plantstr）へ投稿を露出させる reciprocity タグ値（#383）。 */
export const TAG_PLANTSTR = "plantstr";

/** client タグの値。可視性には影響しない。 */
export const CLIENT_NAME = "hanoba";

/** nostr.build の画像アップロードエンドポイント（NIP-98 認証）。EXIF はサーバ側で自動削除。 */
export const NOSTR_BUILD_UPLOAD_URL = "https://nostr.build/api/v2/upload/files";

/** nostr.build の画像削除（NIP-96）ベース。`<base>/<sha256>` を DELETE する（#28）。 */
export const NOSTR_BUILD_DELETE_BASE = "https://nostr.build/api/v2/nip96/upload";
