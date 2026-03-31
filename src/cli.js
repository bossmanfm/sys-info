const { Command } = require('commander');
const chalk = require('chalk');
const os = require('os');

const program = new Command();

function formatBytes(bytes) {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = 0;
  while (bytes >= 1024 && i < units.length - 1) {
    bytes /= 1024;
    i++;
  }
  return `${bytes.toFixed(2)} ${units[i]}`;
}

function formatUptime(seconds) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return `${days}d ${hours}h ${mins}m`;
}

program
  .name('sysinfo')
  .description('System information')
  .version('1.0.0');

program
  .command('all')
  .description('Show all system info')
  .action(() => {
    console.log(chalk.cyan('\n🖥️  System Information:\n'));
    
    console.log(chalk.bold('OS:'));
    console.log(`  Platform: ${os.platform()}`);
    console.log(`  Release: ${os.release()}`);
    console.log(`  Type: ${os.type()}`);
    console.log(`  Arch: ${os.arch()}`);
    
    console.log(chalk.bold('\nCPU:'));
    console.log(`  Model: ${os.cpus()[0].model}`);
    console.log(`  Cores: ${os.cpus().length}`);
    console.log(`  Speed: ${os.cpus()[0].speed} MHz`);
    
    console.log(chalk.bold('\nMemory:'));
    const total = os.totalmem();
    const free = os.freemem();
    const used = total - free;
    console.log(`  Total: ${formatBytes(total)}`);
    console.log(`  Used: ${formatBytes(used)}`);
    console.log(`  Free: ${formatBytes(free)}`);
    console.log(`  Usage: ${((used / total) * 100).toFixed(1)}%`);
    
    console.log(chalk.bold('\nSystem:'));
    console.log(`  Hostname: ${os.hostname()}`);
    console.log(`  Uptime: ${formatUptime(os.uptime())}`);
    console.log(`  Home: ${os.homedir()}`);
    console.log(`  Temp: ${os.tmpdir()}`);
    console.log();
  });

program
  .command('cpu')
  .description('Show CPU info')
  .action(() => {
    console.log(chalk.cyan('\n🔲 CPU Information:\n'));
    const cpus = os.cpus();
    console.log(`Model: ${cpus[0].model}`);
    console.log(`Cores: ${cpus.length}`);
    console.log(`Speed: ${cpus[0].speed} MHz`);
    console.log(`Architecture: ${os.arch()}`);
    console.log();
  });

program
  .command('memory')
  .alias('mem')
  .description('Show memory info')
  .action(() => {
    console.log(chalk.cyan('\n💾 Memory Information:\n'));
    const total = os.totalmem();
    const free = os.freemem();
    const used = total - free;
    
    console.log(`Total: ${formatBytes(total)}`);
    console.log(`Used: ${formatBytes(used)} (${((used / total) * 100).toFixed(1)}%)`);
    console.log(`Free: ${formatBytes(free)}`);
    
    // Visual bar
    const barWidth = 30;
    const usedBars = Math.floor((used / total) * barWidth);
    const bar = '█'.repeat(usedBars) + '░'.repeat(barWidth - usedBars);
    console.log(`\n[${chalk.yellow(bar)}]`);
    console.log();
  });

program
  .command('os')
  .description('Show OS info')
  .action(() => {
    console.log(chalk.cyan('\n🖥️  OS Information:\n'));
    console.log(`Platform: ${os.platform()}`);
    console.log(`Release: ${os.release()}`);
    console.log(`Type: ${os.type()}`);
    console.log(`Arch: ${os.arch()}`);
    console.log(`Hostname: ${os.hostname()}`);
    console.log(`Uptime: ${formatUptime(os.uptime())}`);
    console.log();
  });

program
  .command('disks')
  .description('Show disk info')
  .action(() => {
    try {
      const { execSync } = require('child_process');
      const output = execSync('df -h', { encoding: 'utf8' });
      console.log(chalk.cyan('\n💽 Disk Information:\n'));
      console.log(output);
    } catch {
      console.log(chalk.red('❌ Unable to get disk info'));
    }
  });

program
  .command('users')
  .description('Show current user info')
  .action(() => {
    console.log(chalk.cyan('\n👤 User Information:\n'));
    console.log(`Username: ${os.userInfo().username}`);
    console.log(`Home: ${os.homedir()}`);
    console.log(`Shell: ${os.userInfo().shell || 'N/A'}`);
    console.log();
  });

program.parse();
