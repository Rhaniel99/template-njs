import 'dotenv/config';
import { migrator } from './umzug.js';

const cmd = process.argv[2];

try {
  if (cmd === 'up') {
    await migrator.up();
    console.log('✅ Todas as migrations pendentes foram aplicadas.');
  } else if (cmd === 'down') {
    await migrator.down();
    console.log('⬇️ Última migration revertida.');
  } else if (cmd === 'status') {
    const pending = await migrator.pending();
    const executed = await migrator.executed();
    console.log('\n📦 Status das Migrations:');
    console.log('✅ Executadas:', executed.map(m => m.name));
    console.log('⏳ Pendentes:', pending.map(m => m.name));
  } else {
    console.log('Uso: node src/database/migrate.js [up|down|status]');
  }
  process.exit(0);
} catch (err) {
  console.error('❌ Erro na migration:', err);
  process.exit(1);
}