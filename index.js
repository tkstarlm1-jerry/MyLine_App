// index.html 中的腳本片段
async function submitOrder() {
    const profile = await liff.getProfile(); // 取得 LINE 用戶資料
    const orderData = {
        userId: profile.userId,
        userName: profile.displayName,
        item: "珍珠奶茶",
        time: new Date().toISOString()
    };

    // 呼叫你的後端 Node.js API
    const response = await fetch('https://你的後端網址/addOrder', {
        method: 'POST',
        body: JSON.stringify(orderData),
        headers: { 'Content-Type': 'application/json' }
    });

    if (response.ok) alert("訂單已存入資料庫！");
    
}