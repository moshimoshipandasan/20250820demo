const { chromium } = require('playwright');
const path = require('path');

(async () => {
    const browser = await chromium.launch({ 
        headless: false,
        args: ['--start-maximized']
    });
    
    const context = await browser.newContext({
        viewport: null
    });
    
    const page = await context.newPage();
    
    // ローカルHTMLファイルを開く
    const filePath = path.join(__dirname, 'index.html');
    await page.goto(`file://${filePath}`);
    
    console.log('ウェブサイトをプレビュー中...');
    console.log('画像が表示されているか確認してください');
    
    // スクリーンショットを撮る
    await page.screenshot({ 
        path: 'preview-screenshot.png',
        fullPage: true 
    });
    
    console.log('スクリーンショットを preview-screenshot.png に保存しました');
    
    // ブラウザを開いたままにする
    await page.waitForTimeout(300000); // 5分間開いたままにする
})();