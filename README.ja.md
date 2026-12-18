# AniGym · アニメコーチと自宅で筋トレ

[简体中文](README.md) · [English](README.en.md) · **日本語**

**推しと一緒なら、もう1セットできるかも。**

AniGym（次元健身房）は、ブラウザで使える無料のオープンソースのフィットネスアプリです。2人のアニメコーチから選び、着せ替えや音声付きの2D・3Dのお手本で自宅トレーニングを楽しめます。「座って肩甲骨寄せ」を2セット終えると猫のステッカーを獲得。練習したメニューと時間はブラウザのカレンダーで振り返れます。登録・インストールは不要です。

[19のメニュー](https://gym.aibitfun.com/mini/guide/ja/#workouts) · [100種目の図解](https://gym.aibitfun.com/mini/guide/ja/#moves) · [トレーニングを開く](https://aibitfun.com/anigym?lang=ja) · [3Dスタジオ](https://gym.aibitfun.com/mini/lab/)

![ランニングトラックに立つAniGymのアニメコーチ](mini/guide/media/share-ja.jpg)

## 今日のメニューを選ぶ

- **デスクワークの合間に**　[椅子に座ったままの6分ストレッチ](https://gym.aibitfun.com/mini/guide/ja/workouts/chair/)なら、椅子が1脚あれば始められます。
- **自宅で静かに運動したいときに**　[ジャンプなしの有酸素運動13分](https://gym.aibitfun.com/mini/guide/ja/workouts/step/)は器具も不要です。
- **フォームを確認したいときに**　[ダンベルカール](https://gym.aibitfun.com/mini/guide/ja/moves/9101/)の3D見本を横から見て、肘の位置を確認してみましょう。

ガイドは日本語・英語・簡体字中国語で読めます。**[日本語で始める](https://aibitfun.com/anigym?lang=ja)** を開くか、ホームの歯車から「設定 → 言語」で日本語を選んでください。画面と音声が同時に切り替わります。メニューを選んで「トレーニング開始」を押すとスタートします。途中で2Dと3Dを切り替えても、タイマーはそのまま進みます。3D表示にはWebGL 2が必要です。

## コーチと自分だけのメニュー

コーチごとに各言語で249種類の音声ガイドを用意しました。2Dでは髪型、トップス、ボトムス、靴を自由に組み合わせられます。運動を続けるとアクセサリーや記念写真を獲得できます。「カスタム」では種目、順番、時間、セット数を調整できます。

目指すのは、誰もが自分の推しと一緒に運動できる場所です。開発者は[キャラクターテンプレート](mini-tools/characters.md)を使い、オリジナルキャラクターや利用許諾を得たキャラクターを組み込めます。現時点では画像、Live2D、VRMの直接読み込みには対応していません。

開発のきっかけは[『リングフィット アドベンチャー』から考えた2分間のメニュー](https://gym.aibitfun.com/mini/blog/ja/anime-fitness-games/)で紹介しています。[着せ替えで変えられるところ](https://gym.aibitfun.com/mini/blog/ja/avatar-customization/)や[同じ種目を2Dと3Dで見比べる方法](https://gym.aibitfun.com/mini/blog/ja/2d-vs-3d-fitness/)もご覧ください。

## ローカルで起動する

Python 3.10以上とブラウザがあれば起動できます。フロントエンド、モデル、音声はリポジトリに含まれています。

```sh
git clone https://github.com/alittlebitfun/AniGym.git
cd AniGym
python3 dev.py
```

[日本語ガイド](http://127.0.0.1:8737/mini/guide/ja/)または[トレーニング画面](http://127.0.0.1:8737/mini/)を開きます。自作メニュー、運動履歴、体重はこのブラウザに保存され、サイトデータを消すと削除されます。既定メニューの実施回数とお気に入り数の集計には、メニューID、操作の種類、ランダムなキーが送信されます。

公開する場合は `mini/` だけを `/mini/` に配置し、`/mini/api/courses` を `community/server.py` に転送します。`MINI_ORIGIN` にサイトのオリジンを指定し、`MINI_DB` は公開ディレクトリの外に置きます。`dev.py` はローカル確認用です。[ガイドの再生成](mini-tools/seo/README.md)の前に `ANIGYM_ORIGIN` を設定してください。

開発にはNode.js 22を使います。`npm ci` の後、`npm run build`、`npm run build:seo`、`npm test`、`npm run test:seo` の順に実行してください。[多言語カタログ（JSON）](https://gym.aibitfun.com/mini/guide/catalog.json)と[サイトマップ](https://gym.aibitfun.com/mini/sitemap.xml)も公開しています。

## 謝辞とライセンス

[DuarteSantos8 さんと openGym のコントリビューターの皆さん](https://github.com/DuarteSantos8/openGym)に感謝します。AniGym は openGym に着想を得て独自に開発・運営しています。最初の6つのプランには openGym の形式を採用し、100種目のうち89種目は [v1.4.7 のカタログ](https://github.com/DuarteSantos8/openGym/tree/v1.4.7/catalogue/browse)と共通の番号を使用しています。プレイヤー、アニメーション、3言語の音声、集計機能は独自に制作しました。openGym のアカウントやサーバーは不要で、Gym visual の画像・動画は含まれません。

[GNU AGPL v3.0](LICENSE) · [モデル・音声の出典とライセンス](NOTICE.md)
