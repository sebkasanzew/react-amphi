#!/usr/bin/env bun
import React from 'react'
import { render } from 'ink'
import App from './app.js'

const ESC = '\u{1B}'

// Clear screen on startup
process.stdout.write(`${ESC}[2J${ESC}[3J${ESC}[H`)

render(<App />)
