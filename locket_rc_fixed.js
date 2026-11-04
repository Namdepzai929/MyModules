/***********************************************
> Locket RevenueCat Subscriptions & Filter Unlock
> Fixed for Namdepzai929
***********************************************/

var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "",
    obj = JSON.parse($response.body);

var FAR_FUTURE = "9999-01-09T10:10:14Z";
var PURCHASE_DATE = "2024-11-29T10:10:14Z";

function createSub(productId, priceAmount, priceCurrency) {
    return {
        auto_resume_date: null,
        display_name: productId,
        is_sandbox: true,
        ownership_type: "PURCHASED",
        billing_issues_detected_at: null,
        management_url: "https://apps.apple.com/account/subscriptions",
        period_type: "normal",
        price: {
            amount: priceAmount,
            currency: priceCurrency
        },
        expires_date: FAR_FUTURE,
        grace_period_expires_date: null,
        refunded_at: null,
        unsubscribe_detected_at: null,
        original_purchase_date: PURCHASE_DATE,
        purchase_date: PURCHASE_DATE,
        store: "app_store",
        store_transaction_id: "2000001108724193"
    };
}

function createEnt(productId) {
    return {
        grace_period_expires_date: null,
        purchase_date: PURCHASE_DATE,
        product_identifier: productId,
        expires_date: FAR_FUTURE
    };
}

if (obj && obj.subscriber) {
    obj.Attention = "Chúc mừng bạn! Locket Gold + Toàn bộ Filter đã được mở khóa!";
    obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
    obj.subscriber.entitlements = obj.subscriber.entitlements || {};

    // 1. Mở khóa Gold
    var goldProduct = "locket_1600_1y";
    obj.subscriber.subscriptions[goldProduct] = createSub(goldProduct, 399000.0, "VND");
    obj.subscriber.entitlements["Gold"] = createEnt(goldProduct);
    obj.subscriber.entitlements["pro"] = createEnt(goldProduct);

    // 2. Mở khóa Filter Packs & Effect Packs
    var filterPack10 = "com.locket.Locket.FilterPack_10Photos_400";
    var filterPack20 = "com.locket.Locket.FilterPack_20Photos_500";
    
    obj.subscriber.subscriptions[filterPack10] = createSub(filterPack10, 0.0, "USD");
    obj.subscriber.subscriptions[filterPack20] = createSub(filterPack20, 0.0, "USD");

    obj.subscriber.entitlements["effect_pack_10"] = createEnt(filterPack10);
    obj.subscriber.entitlements["effect_pack_20"] = createEnt(filterPack20);
    obj.subscriber.entitlements["effect_pack"] = createEnt(filterPack20);
    obj.subscriber.entitlements["filter_pack"] = createEnt(filterPack20);
    obj.subscriber.entitlements["filters"] = createEnt(filterPack20);
    obj.subscriber.entitlements["camera_filters"] = createEnt(filterPack20);
    obj.subscriber.entitlements["Filters"] = createEnt(filterPack20);
}

$done({
    body: JSON.stringify(obj)
});