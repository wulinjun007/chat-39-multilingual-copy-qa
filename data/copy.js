/* 原创促销文案、术语表、错误样本（全部虚构，执行者撰写）。
   泰语、越南语、印尼语译文为参考示例，未经目标语言母语者确认；按钮词“รับเลย / Nhận ngay / Klaim sekarang”取自用户 Grok 对话（来源：用户 Grok 对话，未独立核验）。 */
var COPY = {
  locales: [
    { id: 'zh-CN', zh: '中文', cur: 'CNY', min: 100, off: 20, review: 'source' },
    { id: 'en-US', zh: '英语', cur: 'USD', min: 15, off: 3, review: 'draft' },
    { id: 'th-TH', zh: '泰语', cur: 'THB', min: 500, off: 100, review: 'unconfirmed' },
    { id: 'vi-VN', zh: '越南语', cur: 'VND', min: 300000, off: 60000, review: 'unconfirmed' },
    { id: 'id-ID', zh: '印尼语', cur: 'IDR', min: 150000, off: 30000, review: 'unconfirmed' }
  ],
  campaign: { start: '2026-12-20T10:00', end: '2026-12-31T23:59', limit: 1 },
  segs: [
    { id: 'time', zh: '活动时间：{start} 至 {end}（当地时间）' },
    { id: 'rule', zh: '满 {min} 减 {off}' },
    { id: 'limit', zh: '每人限领 {n} 次，仅限新用户' },
    { id: 'exclude', zh: '不可与其他优惠同时使用' },
    { id: 'button', zh: '立即领取' }
  ],
  // 参考译文：en 为执行者撰写；th / vi / id 未经母语者确认
  ref: {
    'en-US': { time: 'Promotion period: {start} to {end} (local time)', rule: 'Spend {min}, get {off} off', limit: 'Limit {n} per person. New users only.', exclude: 'Cannot be combined with other offers.', button: 'Claim now' },
    'th-TH': { time: 'ระยะเวลากิจกรรม: {start} ถึง {end} (เวลาท้องถิ่น)', rule: 'ซื้อครบ {min} ลด {off}', limit: 'จำกัด {n} ครั้งต่อคน เฉพาะผู้ใช้ใหม่', exclude: 'ไม่สามารถใช้ร่วมกับโปรโมชันอื่น', button: 'รับเลย' },
    'vi-VN': { time: 'Thời gian khuyến mãi: {start} đến {end} (giờ địa phương)', rule: 'Mua từ {min} giảm {off}', limit: 'Giới hạn {n} lần mỗi người. Chỉ dành cho người dùng mới.', exclude: 'Không áp dụng đồng thời với ưu đãi khác.', button: 'Nhận ngay' },
    'id-ID': { time: 'Periode promo: {start} sampai {end} (waktu setempat)', rule: 'Belanja min. {min}, potongan {off}', limit: 'Maksimal {n} kali per orang. Khusus pengguna baru.', exclude: 'Tidak dapat digabung dengan promo lain.', button: 'Klaim sekarang' }
  },
  // 术语表：每个条件词在各语言里必须出现的关键词（用于“条件弱化”检查）
  terms: [
    { zh: '立即领取', 'en-US': 'Claim now', 'th-TH': 'รับเลย', 'vi-VN': 'Nhận ngay', 'id-ID': 'Klaim sekarang', note: '按钮；泰/越/印尼三词取自对话' },
    { zh: '当地时间', 'en-US': 'local time', 'th-TH': 'เวลาท้องถิ่น', 'vi-VN': 'giờ địa phương', 'id-ID': 'waktu setempat', note: '时间必须带时区说明', key: 'tz' },
    { zh: '每人限', 'en-US': 'per person', 'th-TH': 'ต่อคน', 'vi-VN': 'mỗi người', 'id-ID': 'per orang', note: '限制条款，不可省略', key: 'limit' },
    { zh: '仅限新用户', 'en-US': 'New users only', 'th-TH': 'ผู้ใช้ใหม่', 'vi-VN': 'người dùng mới', 'id-ID': 'pengguna baru', note: '领取条件，不可省略', key: 'new' },
    { zh: '不可同时使用', 'en-US': 'Cannot be combined', 'th-TH': 'ไม่สามารถใช้ร่วม', 'vi-VN': 'Không áp dụng đồng thời', 'id-ID': 'Tidak dapat digabung', note: '限制条款', key: 'excl' },
    { zh: '满…减…', 'en-US': 'Spend … get … off', 'th-TH': 'ซื้อครบ … ลด …', 'vi-VN': 'Mua từ … giảm …', 'id-ID': 'Belanja min. … potongan …', note: '门槛与减免两个数都要在' },
    { zh: '活动时间', 'en-US': 'Promotion period', 'th-TH': 'ระยะเวลากิจกรรม', 'vi-VN': 'Thời gian khuyến mãi', 'id-ID': 'Periode promo', note: '' }
  ],
  // 错误样本：构造（测试用），每条写明应被哪条规则抓到
  errors: [
    { id: 'E01', loc: 'vi-VN', seg: 'rule', text: 'Mua từ 300,000₫ giảm 60,000₫', expect: 'NUM_SEP', why: '越南语千位分隔应为“.”' },
    { id: 'E02', loc: 'id-ID', seg: 'rule', text: 'Belanja min. 150.000 Rp, potongan 30.000 Rp', expect: 'CUR_POS', why: 'Rp 应在数字前' },
    { id: 'E03', loc: 'th-TH', seg: 'button', text: 'รับ เลย', expect: 'TH_SPACE', why: '泰语词间不加空格' },
    { id: 'E04', loc: 'en-US', seg: 'time', text: 'Promotion period: 12/20/2026 10:00 to 03/04/2027 23:59 (local time)', expect: 'DATE_AMBIG', why: '03/04 可读成 3 月 4 日或 4 月 3 日；且日期本身也错了' },
    { id: 'E05', loc: 'en-US', seg: 'rule', text: 'Spend $1,000, get $3 off', expect: 'NUM_MISMATCH', why: '门槛从 15 变成 1000' },
    { id: 'E06', loc: 'en-US', seg: 'limit', text: 'New users only.', expect: 'COND_MISSING', why: '漏了“每人限领 1 次”' },
    { id: 'E07', loc: 'vi-VN', seg: 'button', text: 'Nhấn vào đây để nhận phiếu giảm giá ngay bây giờ', expect: 'BTN_LONG', why: '按钮太长，手机上放不下' },
    { id: 'E08', loc: 'id-ID', seg: 'rule', text: 'Belanja min. Rp 150,000, potongan Rp 30,000', expect: 'NUM_SEP', why: '印尼语千位分隔应为“.”' },
    { id: 'E09', loc: 'en-US', seg: 'time', text: 'Promotion period: Dec 20, 2026 10:00 to Dec 31, 2026 11:59', expect: 'NUM_MISMATCH', why: '23:59 被写成 11:59，且缺 local time' },
    { id: 'E10', loc: 'th-TH', seg: 'time', text: 'ระยะเวลากิจกรรม: 20/12/2569 10:00 ถึง 31/12/2026 23:59 (เวลาท้องถิ่น)', expect: 'TH_YEAR', why: '同一句里佛历 2569 和公历 2026 混用' },
    { id: 'E11', loc: 'vi-VN', seg: 'limit', text: 'Chỉ dành cho người dùng mới.', expect: 'COND_MISSING', why: '漏了次数限制' },
    { id: 'E12', loc: 'en-US', seg: 'exclude', text: 'Can be combined with other offers.', expect: 'COND_MISSING', why: '意思反了：不可叠加变成可叠加' }
  ]
};
if (typeof module !== 'undefined') module.exports = COPY;
