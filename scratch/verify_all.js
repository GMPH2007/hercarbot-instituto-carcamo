const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

console.log('=== RUNNING ALL TESTS AND VALIDATIONS ===\n');

// 1. Syntax check on js files
const jsDirs = ['js', '.', 'scratch'];
let checkedCount = 0;
for (const dir of jsDirs) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
  for (const file of files) {
    const fullPath = path.join(dir, file);
    try {
      execSync(`node -c "${fullPath}"`);
      checkedCount++;
    } catch (e) {
      console.error(`Syntax error in ${fullPath}:`, e.message);
      process.exit(1);
    }
  }
}
console.log(`✓ Syntax check passed for all ${checkedCount} JavaScript files.`);

// 2. Run all major test suites
const testSuites = [
  'scratch/test_full_suite.js',
  'scratch/test_mobile_responsiveness.js',
  'scratch/test_seo_discoverability.js',
  'scratch/test_ui_chat_history_tupa.js',
  'scratch/test_fut_logic.js',
  'scratch/test_hercar_sql_roles.js',
  'scratch/test_security_and_bank_anti_confusion.js',
  'scratch/test_voice_and_ieshercar_knowledge.js',
  'scratch/test_zero_backdoors.js',
  'scratch/test_private_registration.js',
  'scratch/test_panel_sql_auth_ui.js',
  'scratch/test_google_auth_and_gmail.js',
  'scratch/test_email_governance_recovery.js'
];

for (const suite of testSuites) {
  console.log(`\n--- Running ${suite} ---`);
  try {
    const out = execSync(`node "${suite}"`, { encoding: 'utf8' });
    console.log(out.trim());
  } catch (err) {
    console.error(`FAILED: ${suite}`, err.stdout || err.message);
    process.exit(1);
  }
}

console.log('\n========================================================');
console.log('✓ ALL TEST SUITES PASSED METICULOUSLY WITH ZERO FAILURES');
console.log('========================================================');
