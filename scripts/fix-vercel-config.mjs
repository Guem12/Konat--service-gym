import fs from 'node:fs';
import path from 'node:path';

const functionsDir = path.join(process.cwd(), '.vercel', 'output', 'functions');

if (fs.existsSync(functionsDir)) {
  const entries = fs.readdirSync(functionsDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory() && entry.name.endsWith('.func')) {
      const configPath = path.join(functionsDir, entry.name, '.vc-config.json');
      if (fs.existsSync(configPath)) {
        try {
          const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
          if (config.runtime === 'nodejs18.x' || config.runtime === 'nodejs20.x') {
            console.log(`[fix-vercel-config] Updating ${entry.name} runtime from ${config.runtime} to nodejs22.x`);
            config.runtime = 'nodejs22.x';
            fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
          }
        } catch (err) {
          console.error(`[fix-vercel-config] Error updating ${configPath}:`, err);
        }
      }
    }
  }
}
