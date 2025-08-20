const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ 
        headless: false,
        args: ['--start-maximized']
    });
    
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 }
    });
    
    const page = await context.newPage();
    
    // ローカルサーバー経由でアクセス
    await page.goto('http://localhost:8080');
    
    console.log('ウェブサイトをプレビュー中...');
    console.log('http://localhost:8080 でアクセス可能です');
    
    // スクリーンショットを撮る
    await page.screenshot({ 
        path: 'website-preview.png',
        fullPage: true 
    });
    
    console.log('スクリーンショットを website-preview.png に保存しました');
    
    // ブラウザを開いたままにする
    await page.waitForTimeout(300000); // 5分間開いたままにする
})();