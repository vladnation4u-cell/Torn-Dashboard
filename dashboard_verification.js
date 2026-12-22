// Verification script for the dashboard.
// Since the dashboard relies on IndexedDB, localStorage, and external Torn API,
// I cannot "run" the full application here. 
// I will perform a static analysis to verify feature compliance.

const fs = require('fs');

function verifyDashboardCode() {
  const code = fs.readFileSync('v:/Claude/Torn Companion/Index.html.txt', 'utf8');

  const requiredElements = [
    'id="apiKey"',
    'id="btnQuickSync"',
    'id="btnFullSync"',
    'data-page="overview"',
    'data-page="gym"',
    'data-page="flights"',
    'data-page="trading"',
    'data-page="bazaar"',
    'data-page="faction"',
    'data-page="networth"'
  ];

  console.log("--- Verification: Core UI Elements ---");
  requiredElements.forEach(el => {
    if (code.includes(el)) {
      console.log(`[PASS] Found ${el}`);
    } else {
      console.error(`[FAIL] Missing ${el}`);
    }
  });

  console.log("\n--- Verification: Core Sync Logic ---");
  if (code.includes('runSync')) {
    console.log("[PASS] runSync function exists");
  } else {
    console.error("[FAIL] runSync function missing");
  }

  if (code.includes('fetchTornWithWait')) {
    console.log("[PASS] fetchTornWithWait helper exists");
  } else {
    console.error("[FAIL] fetchTornWithWait helper missing");
  }
}

verifyDashboardCode();
