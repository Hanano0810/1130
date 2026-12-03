// このサイトは「1人のため」のサイトです。
// ここを書きかえるだけで中身が変わります。
// 写真は images フォルダに入れて、"images/ファイル名.jpg" のように書きます（空のままだと灰色の枠が出ます）。
// 「〇〇」や「（ここに…）」のところは、まだ中身が入っていない部分です。

const SITE = {
  name: "ゆうと",            // 呼び名（画面のあちこちに出ます）
  logo: "yuto",           // プロフィールページ上のロゴ文字
  team: "26Webチーム",
  color: "#4a4a8a",          // メインの色（封筒のシール・上のメニュー）
  bg: "#babbc8",             // 背景の色

  // ミニゲーム（みんな共通の「つなげて消す」パズル）。30秒あそぶと手紙がひらきます
  game: {
    title: `同じどうぶつをつなげて消そう！
30秒でハイスコアをめざしてね`,
  },

  // 手紙
  letter: {
    to: "ゆうとへ",
    body: `　まずは一年と半年お疲れ様でした！そして一緒にここまで辞めずにやってこれて良かったです！
　ゆうとは、たかとしという同期男無しでもチーミに来てくれて積極的にタスクに参加してくれてほんとにアツい。ありがとう。特に最初のほうはコンポとかTOPのコーディングをゆうとに任せちゃうことが多くて、めちゃくちゃ大変だったと思うけどやり遂げてくれてありがとう！そして何よりも約50万うかして企画検索自作したのえぐい！！！多分去年までのWebチームはこの外注に予算も交渉も苦しめられていたはずで、それがぽっかりなくなったのは私たちが大方安定して公式サイト制作を終えられた理由の7割くらいをしめるといっても過言ではないんじゃないかなと思います。何回も言ってるけどほんとにすごい！大大感謝！ゆうとにはこの企画検索とかコーディング以外にもチーミとかレクでも助けられました。今年の既存まじでみんな対外モチベが無い中、局合宿にもいろいろなチームのレクにも参加してくれて（してくれてっていう表現は変だけど）、Webチーム既存一人じゃないみたいな安心がありました。まあでもゆうと他部署に知り合い意外といるしあんまWebで固まろーーっていう感じじゃなかったからうん。やっぱ微妙に安心感は無かったかもです。チーム内のレクに関しては！ゆうとがいることで新規男子も気軽に来やすくなったと思うし感謝してます！
　改めて、これまでタスク面とかでも無茶いうこと多かったと思うし、失敗・へま・勘違いたくさんしてきちゃったけど支えてくれてありがとうございました！ゆうとと25・26Webチームやってこれてよかったです！`,
    from: "はなのより",
  },

  // 「〇〇を知る」を押すと出るページ（担当と制作物）
  works: {
    role: `新歓サイト制作
参加団体・参加者募集サイト制作
仮サイト制作
早稲田祭2026公式サイト制作
50万うかした最高の企画検索担当`,
    items: [
      // link: "profile" にすると、このサイトのプロフィールページに進みます
      //       ほかのサイトに飛ばしたいときは "https://..." を書きます（空ならタップしても何もしません）
      // image: 制作物のスクリーンショット 例: "images/work-timetable.png"
      { title: "新歓サイトーホームページ", image: "images/work-shinkan-home.webp", link: "https://wasedasai.github.io/26-Shinkan/" },
      { title: "新歓サイトー入会方法", image: "images/work-shinkan-enter.webp", link: "https://wasedasai.github.io/26-Shinkan/pages/how-to-enter.html" },
      { title: "新歓サイトー運スタの1年・1日", image: "images/work-shinkan-oneyear.webp", link: "https://wasedasai.github.io/26-Shinkan/pages/one-year.html" },
      { title: "参加団体・参加者募集サイトーホームページ", image: "images/work-sansan-home.webp", link: "https://wasedasai.github.io/2026-sansan/index.html" },
      { title: "参加団体・参加者募集サイトー企画一覧", image: "images/work-sansan-event.png", link: "https://wasedasai.github.io/2026-sansan/pages/event.html" },
      { title: "仮サイトー地域の皆様へ", image: "images/work-kari-region.png", link: "" },
      { title: "仮サイトー校友の皆様へ", image: "images/work-kari-alumni.png", link: "" },
      { title: "早稲田祭2026公式サイトーホームページ", image: "images/work-official-home.webp", link: "https://wasedasai.net/" },
      { title: "早稲田祭2026公式サイトー企画検索", image: "images/work-official-search.png", link: "https://wasedasai.net/search" },
    ],
  },

};
