/**
 * Meitu VIP & Filter Unlock Script
 * Supports: Meitu (美图秀秀) & Meitu ecosystem apps
 * Handcrafted for Shadowrocket / Surge / Loon / Quantumult X
 */

const url = $request.url;

// 1. REQUEST HOOK (Chặn trừ lượt & hủy popup)
if (typeof $response === "undefined") {
    const isConsume = url.includes("consume") || url.includes("type=consume");
    if (isConsume) {
        $done({
            response: {
                status: 200,
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({
                    code: 0,
                    error_code: "00000",
                    message: "success",
                    data: { consume_status: 1, status: 1 },
                    success: true
                })
            }
        });
    } else {
        $done({});
    }
} 
// 2. RESPONSE HOOK (Mở khóa VIP, Bộ lọc, Quyền hạn)
else {
    let body = $response.body;
    if (body) {
        try {
            let obj = JSON.parse(body);
            const FAR_FUTURE_TS = 4070908800; // 2099-01-01
            const FAR_FUTURE_STR = "2099-12-31 23:59:59";

            // A. User Show & Profile VIP (api.xiuxiu.meitu.com/v1/user/show.json)
            if (url.includes("/user/show.json") || url.includes("/v1/user/")) {
                if (obj.data) {
                    obj.data.is_vip = 1;
                    obj.data.vip_type = 1;
                    obj.data.vip_status = 1;
                    obj.data.vip_expire = FAR_FUTURE_STR;
                    obj.data.expire_time = FAR_FUTURE_TS;
                    obj.data.valid_time = FAR_FUTURE_TS;
                    obj.data.vip_end_time = FAR_FUTURE_STR;
                    obj.data.is_expire = false;
                    obj.data.in_trial_period = false;
                    obj.data.is_valid = true;
                    obj.data.auto_sub = true;
                    obj.data.vip_days = 99999;
                    obj.data.rights = ["all", "vip", "svip", "filter", "template", "cutout", "makeup", "hd"];
                }
            }

            // B. VIP Info & Group VIP (api-sub.meitu.com/v2/user/vip_info)
            if (url.includes("/vip_info") || url.includes("/vip_info_by_group")) {
                obj.code = 0;
                obj.error_code = "00000";
                obj.message = "success";
                obj.success = true;
                obj.data = obj.data || {};
                obj.data.is_vip = 1;
                obj.data.vip_type = 1;
                obj.data.vip_status = 1;
                obj.data.status = 1;
                obj.data.expire_time = FAR_FUTURE_TS;
                obj.data.valid_time = FAR_FUTURE_TS;
                obj.data.vip_end_time = FAR_FUTURE_STR;
                obj.data.is_valid = true;
                obj.data.have_permission = true;
                obj.data.is_expire = false;
                obj.data.rights = [
                    "all", "vip", "svip", "filter", "template", "beauty", 
                    "hair", "skin", "makeup", "erase", "hd", "ai_cutout",
                    "portrait_enhance", "super_resolution"
                ];
            }

            // C. Contract VIP (Hợp đồng thuê bao VIP đang có hiệu lực)
            if (url.includes("/contract/sub/get_valid_contract")) {
                obj.code = 0;
                obj.error_code = "00000";
                obj.message = "success";
                obj.success = true;
                obj.data = [{
                    contract_status: 1,
                    is_valid: true,
                    period_type: 1,
                    status: 1,
                    product_id: "com.meitu.xiuxiu.vip.year",
                    expire_time: FAR_FUTURE_TS
                }];
            }

            // D. Permission & Rights Check (Quyền dùng tính năng & tải Filter)
            if (url.includes("/permission_check") || url.includes("/login_vip_check")) {
                obj.code = 0;
                obj.error_code = "00000";
                obj.message = "success";
                obj.success = true;
                obj.data = obj.data || {};
                obj.data.has_permission = true;
                obj.data.have_permission = true;
                obj.data.is_vip = 1;
                obj.data.status = 1;
            }

            // E. Quota Check & Free Trial Strategy (Luôn có 999 lượt)
            if (url.includes("/function/user/check") || url.includes("/function/strategy/free")) {
                obj.code = 0;
                obj.error_code = "00000";
                obj.message = "success";
                obj.success = true;
                obj.data = obj.data || {};
                obj.data.is_free = true;
                obj.data.free_count = 999;
                obj.data.right_count = 999;
                obj.data.consume_count = 0;
                obj.data.limit_val = 999;
                obj.data.have_permission = true;
                if (Array.isArray(obj.data.function_list)) {
                    obj.data.function_list.forEach(item => {
                        item.is_free = true;
                        item.free_count = 999;
                        item.right_count = 999;
                        item.consume_count = 0;
                        item.limit_val = 999;
                    });
                }
            }

            // F. Material & Filter Package Permission Check
            if (url.includes("/material/") || url.includes("/h5/vip") || url.includes("/vip/")) {
                if (obj.data) {
                    obj.data.is_vip = 1;
                    obj.data.vip_type = 1;
                    obj.data.have_permission = true;
                    obj.data.is_free = true;
                }
            }

            // G. Meidou / Coin Balance (Số dư hạt đậu ảo để dùng tính năng AI)
            if (url.includes("/account/balance")) {
                obj.code = 0;
                obj.data = {
                    balance: 99999,
                    gift_balance: 99999,
                    paid_balance: 99999,
                    total_balance: 99999
                };
            }

            $done({ body: JSON.stringify(obj) });
        } catch (e) {
            $done({});
        }
    } else {
        $done({});
    }
}