# CLI Todo App

A command-line todo manager built with Node.js and TypeScript. Tasks are stored in a local JSON file.

## Features

- Add, list, edit, complete, and delete tasks
- Input validation with clear error messages
- Typed with TypeScript (strict mode)

## Setup

```bash
npm install
```

## Usage

```bash
npm run todo -- add "Buy milk"
npm run todo -- list
npm run todo -- done 1
npm run todo -- edit 1 "Buy oat milk"
npm run todo -- delete 1
```

## What I learned

- Reading command-line input with `process.argv`
- Reading and writing JSON files with `fs/promises`
- Using async/await with try/catch
- Typing a Node app with TypeScript

## Tech

Node.js, TypeScript, tsx
