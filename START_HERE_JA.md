# 真夜中の宿 · Small Hours

遊ぶには、まず [GMガイド](adventure/index-ja.html) を開き、プレイヤーには [ネタバレなしのカード](adventure/players-ja.html) を共有してください。用意するのは20面ダイス1個です。透過PNGのトークンは `adventure/tokens/`、肖像画は `adventure/portraits/` に入っています。

`preview/index.html` をブラウザーで開くと、オフラインでもマップを試せます。マップ選択と操作ボタンは英語です。矢印キーまたは画面上の矢印ボタンでトークンを動かし、ドアやグリッドは個別のボタンで切り替えます。

マップはすべて2000 × 1400 px、100 px四方のマスが20 × 14です。1マスは5フィートを目安にしてください。オンライン卓の機能でグリッドを表示する場合は、ファイル名に `gridless` が入ったマップを使用します。小物は透過PNGで、ファイルの場所とアトラス座標は `manifest.json` にあります。

`foundry/` のオプションJSONはFoundry VTT 13の形式に合わせています。Foundry本体での読み込みは未検証です。まずグリッドなしPNGをユーザーデータの `small-hours/midnight-inn/` にアップロードします。空のシーンを作り、右クリックメニューの **Import Data** から同じマップのJSONを読み込んでください。画像を別の場所に置いた場合は、シーン設定で背景を選び直します。グリッドを100 px、距離を5フィート、キャンバスの余白を0に設定してください。

商用利用条件は `LICENSE` を参照してください。肖像画はOpenAI ImageGenで生成しました。ベクターイラストとプレビューのコード、文章にもAIを使用しています。

[ギャラリーと無料サンプル](https://small-hours-assets.vercel.app/midnight-inn) · [itch.ioの商品ページ](https://yaotao3000.itch.io/midnight-inn)

GMガイドの情景画を選ぶと全画面になります。情景画は Google Gemini で生成し、効果音はプログラムで合成しました。収録内容とVTTの設定は README.md に記載しています。
