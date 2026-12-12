#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { initStore, openStore, databasePath } from './store.mjs';

const [command, ...args] = process.argv.slice(2);
const root = resolve(args.find((arg) => !arg.startsWith('-')) ?? process.cwd());

function usage() {
  console.log(`Relio — local code graph snapshots

Usage:
  relio init [directory]
  relio status [directory]
  relio revisions [directory]`);
}

try {
  if (command === 'init') {
    initStore(root);
    console.log(`Initialized Relio in ${root}`);
  } else if (command === 'status') {
    if (!existsSync(databasePath(root))) {
      console.log(`Relio is not initialized in ${root}`);
      process.exitCode = 1;
    } else {
      const store = openStore(root);
      try {
        const revisions = store.list();
        console.log(`Relio is initialized in ${root}`);
        console.log(`${revisions.length} saved revision${revisions.length === 1 ? '' : 's'}`);
      } finally {
        store.close();
      }
    }
  } else if (command === 'revisions') {
    const store = openStore(root);
    try {
      for (const revision of store.list()) console.log(revision);
    } finally {
      store.close();
    }
  } else {
    usage();
    if (command) process.exitCode = 1;
  }
} catch (error) {
  console.error(`relio: ${error.message}`);
  process.exitCode = 1;
}
