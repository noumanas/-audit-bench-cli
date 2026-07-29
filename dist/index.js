#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const login_1 = require("./commands/login");
const status_1 = require("./commands/status");
const audit_1 = require("./commands/audit");
const scan_1 = require("./commands/scan");
const update_check_1 = require("./update-check");
const CLI_VERSION = '0.1.0';
// Fire-and-forget — never awaited, so `--help`/`--version` stay instant and a
// command that exits early (e.g. --fail-on) never has to wait on it either.
void (0, update_check_1.checkForUpdate)(CLI_VERSION);
const program = new commander_1.Command();
program.name('auditbench').description('CLI for Audit Bench Ai').version(CLI_VERSION);
program
    .command('login')
    .description('Log in and store an access token locally')
    .option('-e, --email <email>', 'account email')
    .option('-p, --password <password>', 'account password (prompted if omitted)')
    .option('--api-url <url>', 'API base URL')
    .action(login_1.loginCommand);
program.command('logout').description('Clear the stored access token').action(login_1.logoutCommand);
program.command('status').description('Show plan and audit quota usage').action(status_1.statusCommand);
program
    .command('audit <file>')
    .description('Run a single-file audit')
    .option('--provider <provider>', 'LLM provider: anthropic | openai | gemini | deepseek | glm | qwen | kimi | xai | mistral | minimax')
    .option('--fail-on <level>', 'exit non-zero when the verdict is at least this bad: do_not_ship (default) | needs_work | never')
    .action(audit_1.auditCommand);
program
    .command('scan <path>')
    .description('Scan a directory or .zip archive as a repository')
    .option('--provider <provider>', 'LLM provider: anthropic | openai | gemini | deepseek | glm | qwen | kimi | xai | mistral | minimax')
    .option('--fail-on <level>', 'exit non-zero when the verdict is at least this bad: do_not_ship (default) | needs_work | never')
    .action(scan_1.scanCommand);
program.parseAsync(process.argv);
