let merchantPaymentId = "";

// ログ出力用
function addLog(msg) {
  const logArea = document.getElementById("logArea");
  logArea.textContent += (typeof msg === "string" ? msg : JSON.stringify(msg, null, 2)) + "\n";
  logArea.scrollTop = logArea.scrollHeight;
}

// merchantPaymentId 適用
document.getElementById("applyBtn").onclick = function() {
  merchantPaymentId = document.getElementById("merchantPaymentId").value.trim();
  addLog(`[適用] merchantPaymentId = "${merchantPaymentId}"`);
};

// pp.init 本物API
document.getElementById("ppInit").onclick = function() {
  if (!merchantPaymentId) {
    addLog("merchantPaymentIdを入力してください");
    return;
  }
  addLog(`[pp.init] 実行`);
  pp.init({
    env: "SANDBOX", // or "PRODUCTION"
    clientId: "あなたのClientId", // ★要差し替え
    merchantAlias: "あなたのMerchantAlias", // ★要差し替え
    merchantPaymentId: merchantPaymentId,
    amount: 1,
    redirectUrl: "https://dev03.nfeed.co.jp/app/smartpayment/smartpayment.html", // 実際のリダイレクトURL
    redirectType: "UNIVERSAL_LINK",
    isAuthorization: false,
    epochTime: Date.now(),
    productType: "DEFAULT",
    orderType: "ACQUIRING"
  }).then(function(response) {
    addLog({ pp_init_success: response });
  }).catch(function(error) {
    addLog({ pp_init_error: error });
  });
};

// pp.getAuthSts 本物API
document.getElementById("ppGetAuthSts").onclick = function() {
  addLog(`[pp.getAuthSts] 実行`);
  pp.getAuthStatus().then(function(response) {
    addLog({ pp_getAuthSts_success: response });
  }).catch(function(error) {
    addLog({ pp_getAuthSts_error: error });
  });
};

// pp.getLoginUrl 本物API
document.getElementById("ppGetLoginUrl").onclick = function() {
  addLog(`[pp.getLoginUrl] 実行`);
  pp.getLoginUrl().then(function(response) {
    addLog({ pp_getLoginUrl_success: response });
    // 必要ならここで「PayPayログイン」ボタンでリダイレクトなど
  }).catch(function(error) {
    addLog({ pp_getLoginUrl_error: error });
  });
};

// 以降は同様にPayPay SDKまたは独自APIでコーディング
// ボタンによってはPayPayアプリを起動する、または外部URLへジャンプなど

// PayPayログインの例（getLoginUrlのURLへリダイレクト）
document.getElementById("paypayLogin").onclick = function() {
  addLog(`[PayPayログイン] 実行`);
  pp.getLoginUrl().then(function(response) {
    addLog({ loginUrl: response.url });
    window.open(response.url, "_blank");
  }).catch(function(error) {
    addLog({ paypayLogin_error: error });
  });
};

// createOrderなども公式ドキュメントの通りに呼び出してください
document.getElementById("ppCreateOrder").onclick = function() {
  addLog(`[pp.createOrder] 実行`);
  // 必要な引数・仕様は要ドキュメント確認！
  // pp.createOrder({...}).then(...).catch(...)
  addLog({ info: "ここに本番API呼び出しコードを追加" });
};
