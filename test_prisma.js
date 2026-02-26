const { execSync } = require('child_process');
try {
  execSync('npx prisma validate', { stdio: 'pipe' });
} catch (e) {
  console.log("STDOUT:", e.stdout.toString());
  console.error("STDERR:", e.stderr.toString());
}
