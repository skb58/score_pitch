# ScorePitch v1.0.14 (PWA + Android APK)

単一HTML (`index.html`) をベースに、PWA（ホーム画面インストール）と Android APK（GitHub Actions 自動ビルド）の両方に対応させたパッケージです。

## 1. PWA（ホーム画面にアプリ追加）として使う場合
1. このフォルダの中身をそのまま GitHub Pages 等の HTTPS 環境に配置します。
2. スマホの Chrome で開き、設定タブの **「📲 アプリとしてインストール」**（または Chrome メニュー `⋮` →「アプリをインストール」）をタップします。
3. 設定画面・読込/編集画面・モーダルで端末の戻るボタンを押すと、楽譜画面（ホーム）へ戻ります。

## 2. Android APK をビルドして使う場合
1. このZIPの中身をそのまま GitHub リポジトリの `main` ブランチに push します。
2. GitHub の **Actions** タブで **Build Android APK** が自動実行されます（手動実行も可能）。
3. 完了後、Artifacts の **ScorePitch-v1.0.14-apk** をダウンロードし、解凍した `app-debug.apk` を Android 端末へインストールします。

## 今後の更新方法
普段の機能修正やバージョンアップは、これまで通りルートの `index.html` だけを差し替えて push すれば、PWA・APK の両方に自動反映されます。
