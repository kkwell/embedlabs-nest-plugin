'use strict';
// Starts the MCP server of the embedlabs-nest npm package that the user has already installed
// with `npm install -g embedlabs-nest`. This file downloads nothing, runs no shell and opens no
// network connection. It only looks for the package in npm's global folders and loads it.
const fs = require('fs');
const path = require('path');

const PACKAGE_ENTRY = path.join('embedlabs-nest', 'bin', 'embedlabs-nest.js');

function fail(message) {
  // stdout is reserved for MCP messages, so problems are reported on stderr.
  process.stderr.write(`embedlabs-nest plugin: ${message}\n`);
  process.exit(1);
}

// npm on Windows puts global commands in one folder and the packages in node_modules beside them.
// That folder is on PATH, or is %APPDATA%\npm, or is the folder that holds node.exe.
function globalFolders() {
  const folders = (process.env.PATH || '').split(path.delimiter).filter((dir) => path.isAbsolute(dir));
  if (process.env.APPDATA) folders.push(path.join(process.env.APPDATA, 'npm'));
  folders.push(path.dirname(process.execPath));
  return folders;
}

function findPackage() {
  for (const folder of globalFolders()) {
    const entry = path.join(folder, 'node_modules', PACKAGE_ENTRY);
    if (fs.existsSync(entry)) return entry;
  }
  return null;
}

if (process.platform !== 'win32' || process.arch !== 'x64') {
  fail(`the nesting engine runs on Windows x64 only (this computer is ${process.platform}-${process.arch}).`);
}

const entry = findPackage();
if (!entry) {
  fail('the embedlabs-nest package is not installed. Run "npm install -g embedlabs-nest" in a terminal, then restart Claude.');
}

// Same process, so stdin and stdout stay connected to Claude.
process.argv = [process.execPath, entry, 'mcp'];
require(entry);
