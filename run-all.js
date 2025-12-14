import { spawn } from "node:child_process";
import path from "node:path";
import chalk from "chalk";
import ora from "ora";
const root = process.cwd();
const projects = [
  {
    name: "service1",
    dir: path.join(root, "backEnd", "service1"),
    startCmd: ["npm", ["start"]],
  },
  {
    name: "service2",
    dir: path.join(root, "backEnd", "service2"),
    startCmd: ["npm", ["start"]],
  },
  {
    name: "frontEnd",
    dir: path.join(root, "frontEnd"),
    startCmd: ["npm", ["run", "dev"]],
  },
];
async function installAll() {
  const spinner = ora();
  for (const p of projects) {
    console.log(
      chalk.cyanBright(`开始安装${chalk.underline.bold.bgBlue(p.name)}依赖...`)
    );
    spinner.start("安装中...");
    try {
      await new Promise((resolve, reject) => {
        const c = spawn("npm", ["install"], {
          cwd: p.dir,
          stdio: "inherit",
          shell: true,
        });
        c.on("error", reject);
        c.on("close", (code) => (code === 0 ? resolve() : reject()));
      });
    } catch (err) {
      console.error(chalk.red(`安装${p.name}依赖失败: `), err.message);
      spinner.clear();
      throw err;
    }
  }
  spinner.succeed("安装完成，可执行npm start启动服务。");
}

function startAll() {
  const children = [];

  for (const p of projects) {
    const [cmd, args] = p.startCmd;
    const child = spawn(cmd, args, { cwd: p.dir, shell: true });
    child.stdout &&
      child.stdout.on("data", (d) => process.stdout.write(`[${p.name}] ${d}`));
    child.stderr &&
      child.stderr.on("data", (d) => process.stderr.write(`[${p.name}] ${d}`));

    child.on("close", (code) =>
      console.log(`==> ${p.name} exited with ${code}`)
    );
    children.push({ name: p.name, proc: child });
  }

  const killAll = () => {
    for (const c of children) {
      try {
        c.proc.kill("SIGTERM");
      } catch (e) {}
    }
    process.exit(0);
  };

  process.on("SIGINT", killAll);
  process.on("SIGTERM", killAll);

  return children;
}

async function main() {
  const installOnly = process.argv.slice(2).includes("--install");
  if (installOnly) {
    try {
      await installAll();
      process.exit(0);
    } catch (err) {
      console.error(chalk.red("安装依赖失败，请尝试进入目录手动安装依赖。"));
      process.exit(1);
    }
  }
  startAll();
  console.log(chalk.greenBright.bold("前后端服务均已启动。请手动开启nginx。"));
}

main();
