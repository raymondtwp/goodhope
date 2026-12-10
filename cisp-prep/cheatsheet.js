window.CISP_DOMAINS = [
  { id: 1, name: "資訊安全保障", short: "安全保障", icon: "🛡️", desc: "CIA、IATF、PDR/PPDR、生命週期與安全設計原則" },
  { id: 2, name: "網絡安全監管", short: "安全監管", icon: "⚖️", desc: "網安法、數安法、個保法、密碼法與等保 2.0" },
  { id: 3, name: "資訊安全管理", short: "安全管理", icon: "📋", desc: "ISO 27001、ISMS、PDCA、策略體系與人員管理" },
  { id: 4, name: "業務連續性", short: "業務連續性", icon: "🔄", desc: "BIA、RTO/RPO、災備六級、備份策略與 PDCERF" },
  { id: 5, name: "安全工程與運營", short: "工程與運營", icon: "⚙️", desc: "SSE-CMM、SOC/SIEM、變更與組態管理、補丁管理" },
  { id: 6, name: "安全評估", short: "安全評估", icon: "🔍", desc: "GB/T 20984 風險評估、ALE/SLE、風險處置與滲透測試" },
  { id: 7, name: "安全支撐技術", short: "支撐技術", icon: "🔐", desc: "密碼學、國密算法、PKI/CA、認證與存取控制模型" },
  { id: 8, name: "物理與網絡通信安全", short: "物理與網絡", icon: "🌐", desc: "機房物理安全、防火牆/IDS/IPS、IPSec/TLS 與網絡攻防" },
  { id: 9, name: "計算環境安全", short: "計算環境", icon: "💻", desc: "Windows/Linux 加固、數據庫、雲端虛擬化與惡意程式" },
  { id: 10, name: "軟件安全開發", short: "安全開發", icon: "🧩", desc: "SDL、OpenSAMM、STRIDE、OWASP Top 10 與記憶體防護" }
];

window.CISP_CHEATSHEET = [
  {
    title: "1. 資訊安全保障核心模型與原則",
    items: [
      { key: "CIA 三元組", val: "機密性 (Confidentiality)、完整性 (Integrity)、可用性 (Availability)；擴展屬性含真實性、不可否認性、可控性。" },
      { key: "IATF 三要素", val: "人 (核心)、技術 (關鍵)、操作 (紐帶)；四大焦點領域：本地計算環境、區域邊界、網絡和基礎設施、支撐性基礎設施。" },
      { key: "PDR / PPDR 模型", val: "PDR：防護 (Protection)、檢測 (Detection)、響應 (Response)。公式：Pt > Dt + Rt 代表系統安全。PPDR 加上核心「策略 (Policy)」。" },
      { key: "中辦發 [2003] 27 號文", val: "確立「積極防禦、綜合防範」方針，標誌我國資訊安全保障進入「逐步展開和積極推進」階段。" },
      { key: "安全設計原則", val: "最小特權、職責分離、縱深防禦、預設拒絕、最少共享機制、完全仲介、開放設計、心理可接受性。" }
    ]
  },
  {
    title: "2. 網絡安全監管與等保 2.0 必背",
    items: [
      { key: "《網絡安全法》", val: "2017 年 6 月 1 日施行；網信部門統籌協調；網絡日誌留存不少於 6 個月；關鍵資訊基礎設施 (CII) 重要數據境內存儲。" },
      { key: "等保 2.0 五步驟", val: "定級 → 備案（二級及以上需公安機關備案）→ 建設整改 → 等級測評 → 監督檢查。" },
      { key: "等保測評週期", val: "三級系統：每年至少一次；四級系統：每半年至少一次。" },
      { key: "等保 2.0 技術框架", val: "「一個中心，三重防禦」：安全管理中心 + 安全通信網絡、安全區域邊界、安全計算環境。" },
      { key: "《密碼法》分類", val: "核心密碼（絕密級）、普通密碼（機密級、秘密級）屬國家秘密；商用密碼保護不屬於國家秘密的資訊。" },
      { key: "《個人信息保護法》", val: "核心原則為「告知—同意」；處理敏感個人資訊需取得「單獨同意」。" }
    ]
  },
  {
    title: "3. 密碼學與國產商用密碼 (SM)",
    items: [
      { key: "對稱加密", val: "加解密用同一密鑰，速度快，適合大量數據：DES (56位)、3DES、AES (128/192/256位)、SM4（國密分組）。" },
      { key: "非對稱加密", val: "公鑰加密私鑰解密（保機密性）；私鑰簽名公鑰驗證（保真實性與不可否認性）：RSA、ECC、SM2（國密橢圓曲線）。" },
      { key: "雜湊函數 (Hash)", val: "單向不可逆、抗碰撞，用於保證數據完整性：MD5 (128位)、SHA-256 (256位)、SM3（國密雜湊 256位）。" },
      { key: "數位信封", val: "用對稱密鑰加密明文（效率高），再用接收方公鑰加密該對稱密鑰（安全分發）。" },
      { key: "PKI 元件", val: "CA（簽發與管理證書）、RA（審核申請者身份）、CRL（證書吊銷列表）、OCSP（在線證書狀態協議）。" }
    ]
  },
  {
    title: "4. 存取控制與經典安全模型",
    items: [
      { key: "DAC / MAC / RBAC", val: "DAC 自主（資源擁有者決定）；MAC 強制（系統按安全標籤強制執行）；RBAC 基於角色（權限賦予角色，用戶關聯角色）。" },
      { key: "Bell-LaPadula (BLP)", val: "保護【機密性】：不上讀 (No Read Up / 簡單安全特性)、不下寫 (No Write Down / *特性)。" },
      { key: "Biba 模型", val: "保護【完整性】：不下讀 (No Read Down)、不上寫 (No Write Up)，與 BLP 剛好相反。" },
      { key: "Clark-Wilson", val: "商業完整性模型，強調職責分離與良構事務 (Well-formed Transactions)。" },
      { key: "Chinese Wall (利益衝突)", val: "防止同時存取存在利益衝突類別的資訊（如同一顧問不能同時查看兩家競爭銀行數據）。" }
    ]
  },
  {
    title: "5. 業務連續性、災備與應急響應",
    items: [
      { key: "RTO 與 RPO", val: "RTO（恢復時間目標）：業務最多可中斷多久；RPO（恢復點目標）：最多可容忍丟失多少數據。" },
      { key: "備份類型對比", val: "完全備份（備份慢、恢復最快）；增量備份（備份最快、恢復最慢需逐個還原）；差異備份（居中，只需完全+最新差異）。" },
      { key: "災備六級 (GB/T 20988)", val: "1級基本支持 → 2級備用場地 → 3級電子傳輸和部分設備 → 4級電子傳輸及完整設備 → 5級實時數據傳輸及完整設備 → 6級數據零丟失和遠程集群支持。" },
      { key: "應急響應 PDCERF", val: "準備 (Preparation) → 檢測 (Detection) → 抑制 (Containment) → 根除 (Eradication) → 恢復 (Recovery) → 總結/跟進 (Follow-up)。" }
    ]
  },
  {
    title: "6. 風險評估、網絡協議與安全開發",
    items: [
      { key: "風險評估四要素", val: "資產、威脅、脆弱性、已有安全措施（GB/T 20984）。風險處置四策略：降低、規避、轉移、接受。" },
      { key: "定量風險公式", val: "SLE（單次損失預期）= AV（資產價值）× EF（暴露因子）；ALE（年度損失預期）= SLE × ARO（年發生率）。" },
      { key: "IPSec (AH vs ESP)", val: "AH 提供完整性、認證、抗重放（不加密）；ESP 提供機密性、完整性、認證、抗重放。隧道模式保護整個 IP 封包，常用於網關到網關 VPN。" },
      { key: "機房消防與電源", val: "機房忌用水滅火，應採用氣體滅火（如七氟丙烷、IG541）；雙路供電 + UPS 不間斷電源防止斷電。" },
      { key: "OpenSAMM & STRIDE", val: "OpenSAMM 四核心業務功能：治理、構造、驗證、部署。STRIDE：欺騙、篡改、抵賴、資訊洩漏、拒絕服務、權限提升。" },
      { key: "常見 Web 防護", val: "SQL 注入 → 參數化查詢/預編譯；XSS → 輸出編碼/CSP/HttpOnly；CSRF → Anti-CSRF Token / SameSite；緩衝區溢位 → ASLR / DEP(NX) / Stack Canary。" }
    ]
  }
];
