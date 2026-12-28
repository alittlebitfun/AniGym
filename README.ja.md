# AniGym · アニメコーチと自宅で筋トレ

[简体中文](README.md) · [English](README.en.md) · **日本語**

**推しと一緒なら、もう1セットできるかも。**

AniGym（次元健身房）は、ブラウザで使える無料のオープンソースのフィットネスアプリです。2人のアニメコーチから選び、着せ替えや音声付きの2D・3Dのお手本で自宅トレーニングを楽しめます。「座って肩甲骨寄せ」を2セット終えると猫のステッカーを獲得。練習したメニューと時間はブラウザのカレンダーで振り返れます。登録・インストールは不要です。

[23のメニュー](https://gym.aibitfun.com/mini/guide/ja/#workouts) · [100種目の図解](https://gym.aibitfun.com/mini/guide/ja/#moves) · [トレーニングを開く](https://aibitfun.com/anigym?lang=ja) · [3Dスタジオ](https://gym.aibitfun.com/mini/lab/) · [3Dモデルの形式](#3dモデルの形式)

## まずは1分、リズムに乗ってみよう

[4レーン体験版](https://gym.aibitfun.com/mini/ja/?view=rhythm&track=quad&utm_source=github) · [9分](https://gym.aibitfun.com/mini/ja/?view=rhythm&track=quad&level=9&utm_source=github) · [18分](https://gym.aibitfun.com/mini/ja/?view=rhythm&track=quad&level=18&utm_source=github) · [27分](https://gym.aibitfun.com/mini/ja/?view=rhythm&track=quad&level=27&utm_source=github) · [骨盤底リズム](https://gym.aibitfun.com/mini/ja/?view=rhythm&track=lift&utm_source=github) · [自分の曲でトレーニング](https://gym.aibitfun.com/mini/ja/?view=rhythm&track=auto&utm_source=github)

- **4レーン**　足跡が白線に来たら、横に一歩。慣れたら上下のパンチや軽いひざ曲げを加えます。「タップ」に切り替えると、D・F・J・K キーか画面のボタンで遊べます。
- **骨盤底リズム**　「まねる」では、座ったまま60秒間に9回、軽く締めてゆるめる合図が出ます。「タップ」は指だけで遊ぶゲームです。青いバーは長押し、黄色い輪はタップ。カメラは使いません。「まねる」は運動時間を記録し、「タップ」はキーや画面を押したタイミングを採点します。
- **カスタム BEAT**　手元の曲をドラッグするか、「サンプルで試す」を選ぶと、ブラウザが拍を検出して動きを組み立てます。同じ曲で座ったままの運動、全身運動、ボクシングを試せます。曲と3Dモデルは端末内で処理され、エディターを開き直すと再選択が必要です。

2レーンの音ゲーでは「ノーツの見た目」から左右の画像を別々に設定できます。PNG・WebP・JPG に対応し、各5 MBまで。画像はこのブラウザに保存されます。

![ランニングトラックに立つAniGymのアニメコーチ](mini/guide/media/share-ja.jpg)

## 今日のメニューを選ぶ

- **コースラボ · 音ゲー**　「テーマ」から「座ってつま先上げ100回」（逆光宣言）と「座って拳上げ96回」（赤炎パルス）を個別にダウンロード。ステージと効果音は共通で、試聴と0.5×、0.75×、1×の速度に対応します。初期設定は右から左に流れる横レーンで、上が左、下が右です。縦にするとコーチの左右に音符が降ります。途中でも切り替えられ、設定は保存されます。「お手本」は完走すると運動カレンダーに記録されます。「タップ」は左右の丸か A / D キーで遊び、同時に来たら両方を押します。得点のみ表示されます。
- **デスクワークの合間に**　[椅子に座ったままの5分ストレッチ](https://gym.aibitfun.com/mini/guide/ja/workouts/chair/)なら、椅子が1脚あれば始められます。
- **自宅で静かに運動したいときに**　[ジャンプなしの有酸素運動12分](https://gym.aibitfun.com/mini/guide/ja/workouts/step/)は器具も不要です。
- **フォームを確認したいときに**　[ダンベルカール](https://gym.aibitfun.com/mini/guide/ja/moves/9101/)の3D見本を横から見て、肘の位置を確認してみましょう。

ガイドは日本語・英語・簡体字中国語で読めます。**[日本語で始める](https://aibitfun.com/anigym?lang=ja)** を開くか、ホームの歯車から「設定 → 言語」で日本語を選んでください。画面と音声が同時に切り替わります。メニューを選んで「トレーニング開始」を押すとスタートします。途中で2Dと3Dを切り替えても、タイマーはそのまま進みます。3D表示にはWebGL 2が必要です。

「テーマ」から座ったままの運動、仰向けの運動、ハイキング前の6分間の準備運動が選べます。準備運動後はそのままハイキングの時間を計測できます。お手本は0.5〜2倍速で、3Dスタジオでは0.25倍速も選べます。時間はそのままで動作の回数を調整します。カスタムの初期設定では同じ歩行や足踏みが続くと休憩を挟みません。

ホームの「運動タイマー」ではストップウォッチと最長99時間59分のカウントダウンが使えます。一時停止した時間は記録に含みません。ブラウザがバックグラウンドで停止すると通知が遅れることがありますが、再開時に経過時間を計算します。

## コーチと自分だけのメニュー

コーチごとに各言語で249種類の音声ガイドを用意しました。2Dでは髪型、トップス、ボトムス、靴を自由に組み合わせられます。運動を続けるとアクセサリーや記念写真を獲得できます。「カスタム」では種目、順番、時間、セット数を調整できます。

[カスタム BEAT](https://gym.aibitfun.com/mini/ja/?view=rhythm&track=auto&utm_source=github) の「3Dコーチ」で、人型リグとウェイトのあるモデル、またはテクスチャをまとめた ZIP を選べます。開発者は[キャラクターテンプレート](mini-tools/characters.md)を使って、オリジナルのキャラクターや利用許諾を得たモデルを組み込めます。

開発のきっかけは[『リングフィット アドベンチャー』から考えた2分間のメニュー](https://gym.aibitfun.com/mini/blog/ja/anime-fitness-games/)で紹介しています。[着せ替えで変えられるところ](https://gym.aibitfun.com/mini/blog/ja/avatar-customization/)や[同じ種目を2Dと3Dで見比べる方法](https://gym.aibitfun.com/mini/blog/ja/2d-vs-3d-fitness/)もご覧ください。

## 3Dモデルの形式

新しいコーチには、**全身の人型ボーン、スキンウェイト、テクスチャを含む GLB（glTF 2.0）** がおすすめです。AniGym が再生時にボーンを動かすので、100種目分のアニメーションを用意する必要はありません。カスタム BEAT は VRM の人型ボーンと GLB の Mixamo・VRoid 骨名に対応しています。

| 手元のファイル | 組み込む前の準備 |
| --- | --- |
| リグ付きの `.glb` または `.vrm` | 40 MBまでのファイルを選択できます。対応する Mixamo・VRoid の骨格や、ヒューマノイド設定済みの VRM 0.x・1.0 が使えます。 |
| `.gltf`、`.pmx`、一部の `.fbx` | テクスチャのフォルダ構成を保ったまま、フォルダごと、または ZIP で読み込みます。glTF の `.bin` は1つまで。PMX 2.0・2.1 は基本ボーン、ウェイト、メインテクスチャを読み込みます。バイナリ FBX 7.4 は一部のモデルに試験対応しています。 |
| 静的モデル、`.obj`、`.usdz`、その他の FBX | 人型ボーンとウェイトを確認し、足りないものを設定してからテクスチャ内蔵の GLB に書き出します。 |

フォルダと ZIP は512項目まで、展開後の合計は80 MBまでです。変換後の GLB は40 MB以内に収めてください。詳しくは[読み込み仕様](docs/beat-auto.md)をご覧ください。

**モデル選びの目安**　**Rigged** と **Skinned** の表示を探してください。付属の[女性コーチ](mini/lab/coach.glb)と[男性コーチ](mini/lab/coach-male.glb)も、アニメーションクリップなしで動きます。公開前にモデルの改変と再配布が許可されているか確認してください。

**開発者向け**　glTF の `skins` と、体のメッシュの `JOINTS_0`、`WEIGHTS_0` を確認します。[付属のリグ](mini-tools/lab/rig.js)は `J_Bip_*` という名前でボーンを検索します。新しいモデルのボーンを対応付け、[座標系](mini-tools/lab/contract.md)と[マテリアルの割り当て](mini-tools/lab/fabric.js)を確認してください。

## ローカルで起動する

Python 3.10以上とブラウザがあれば起動できます。ビルド済みのフロントエンドと音声をそのまま使えます。

リポジトリには基本コーチ2人、オリジナルの練習曲、カスタム BEAT が含まれます。公式サイトの追加楽曲やキャラクターのパックはソースコードに含まれません。

```sh
git clone https://github.com/alittlebitfun/AniGym.git
cd AniGym
python3 dev.py
```

[日本語ガイド](http://127.0.0.1:8737/mini/guide/ja/)または[トレーニング画面](http://127.0.0.1:8737/mini/)を開きます。自作メニュー、運動履歴、体重はこのブラウザに保存され、サイトデータを消すと削除されます。**設定 → バックアップと復元** から JSON ファイルを書き出せます。別の端末で同じ画面からファイルを読み込み、件数を確認して復元します。現在のデータは上書きされるので、先に書き出しておきましょう。タイマーは一時停止の状態で復元されます。ファイルは暗号化されないため、大切に保管してください。既定メニューの実施回数とお気に入り数の集計には、メニューID、操作の種類、ランダムなキーが送信されます。

公開する場合は `mini/` だけを `/mini/` に配置し、`/mini/api/courses` を `community/server.py` に転送します。`MINI_ORIGIN` にサイトのオリジンを指定し、`MINI_DB` は公開ディレクトリの外に置きます。`dev.py` はローカル確認用です。[ガイドの再生成](mini-tools/seo/README.md)の前に `ANIGYM_ORIGIN` を設定してください。

## BEAT の統計

ホームの歯車から「BEAT 匿名統計」をいつでもオフにできます。初期設定はオンですが、ブラウザの GPC または Do Not Track が有効な場合は自動でオフになります。開始時と終了時に、イベントの種類、ランダムなブラウザ ID とプレイ ID、曲の ID、流入元の区分、開始時刻が同じサイトに送られます。自分で選んだ曲はカスタム BEAT としてまとめて集計し、ファイル、ファイル名、スコアは送信しません。

自分で運用する場合、`beat.sqlite` は標準で `MINI_DB` と同じディレクトリに置かれます。`MINI_BEAT_DB` で保存先を変更できます。どちらも公開ディレクトリの外に置いてください。サーバーは ID をハッシュ化して保存し、書き込み時に直近120日より古い記録を削除します。最大90日分の開始、完走、同日に複数回遊んだ人数、再訪者数を日別（UTC+8）・曲別・流入元別に見るには、実際のパスに置き換えてサーバーで実行します。

```sh
python3 community/beat_metrics.py report /var/lib/mini/beat.sqlite
```

人数はブラウザ単位で数えます。同じ人でも端末を替えると別人として数えられます。複数の曲を遊んだ人は各曲に含まれるため、全体の人数には日別の合計を使ってください。

## 開発

開発にはNode.js 22を使います。`npm ci` の後、`npm run build`、`npm run build:seo`、`npm test`、`npm run test:stats`、`npm run test:seo` の順に実行してください。[多言語カタログ（JSON）](https://gym.aibitfun.com/mini/guide/catalog.json)と[サイトマップ](https://gym.aibitfun.com/mini/sitemap.xml)も公開しています。

## 謝辞とライセンス

[DuarteSantos8 さんと openGym のコントリビューターの皆さん](https://github.com/DuarteSantos8/openGym)に感謝します。AniGym は openGym に着想を得て独自に開発・運営しています。最初の6つのプランには openGym の形式を採用し、100種目のうち89種目は [v1.4.7 のカタログ](https://github.com/DuarteSantos8/openGym/tree/v1.4.7/catalogue/browse)と共通の番号を使用しています。プレイヤー、アニメーション、3言語の音声、集計機能は独自に制作しました。openGym のアカウントやサーバーは不要で、Gym visual の画像・動画は含まれません。

[GNU AGPL v3.0](LICENSE) · [モデル・音声の出典とライセンス](NOTICE.md)
