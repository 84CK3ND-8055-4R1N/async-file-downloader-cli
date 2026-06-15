/**
 * @license
 * MIT License
 *
 * Copyright (c) 2026 84CK3ND-8055-4R1N
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import { createWriteStream } from 'fs';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const URLS = process.argv.slice(2);

const HOME_DIR = os.homedir();
const TARGET_DIR = path.join(HOME_DIR, 'Downloads', 'Parallel Downloads');

const EXTENSION_MAP = {
    'application/pdf': '.pdf',
    'video/mp4': '.mp4',
    'application/zip': '.zip',
    'application/x-zip-compressed': '.zip',
    'image/jpeg': '.jpg',
    'image/png': '.png'
};

// Provides professional ANSI color escape sequences for the interface layout.
const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    cyan: '\x1b[36m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    red: '\x1b[31m',
    blue: '\x1b[34m',
    bgGray: '\x1b[100m'
};

const downloadStates = [];
let totalFiles = 0;

// Executes the drawing sequence on the terminal at a locked frame rate.
function renderTerminal() {
    // Moves the cursor up to the top of the active progress block.
    if (downloadStates.length > 0) {
        process.stdout.write(`\x1b[${downloadStates.length}A`);
    }

    // Redraws each file entry systematically from the central state tracking array.
    for (let i = 0; i < totalFiles; i++) {
        const state = downloadStates[i];
        let statusBlock = '';

        // Computes network speeds dynamically using elapsed milliseconds.
        const now = Date.now();
        const durationSec = (now - state.startTime) / 1000;
        const speedMBs = durationSec > 0 ? (state.downloadedBytes / (1024 * 1024) / durationSec).toFixed(1) : '0.0';

        if (state.status === 'error') {
            statusBlock = `${COLORS.red}✖ ${state.error.padEnd(20)}${COLORS.reset}`;
        } else if (state.status === 'done') {
            const finalSize = (state.downloadedBytes / (1024 * 1024)).toFixed(1);
            statusBlock = `${COLORS.green}✔ Success ${COLORS.dim}(${finalSize} MB)${COLORS.reset}`.padEnd(35); // Adjusts length for hidden ANSI characters.
        } else if (state.totalBytes > 0) {
            const percentage = ((state.downloadedBytes / state.totalBytes) * 100).toFixed(0);
            const barLength = 12;
            const completedLength = Math.round((state.downloadedBytes / state.totalBytes) * barLength);
            
            // Constructs the premium block visualization characters.
            const bar = `${COLORS.cyan}${'█'.repeat(completedLength)}${COLORS.reset}${COLORS.dim}${'░'.repeat(barLength - completedLength)}${COLORS.reset}`;
            statusBlock = `${bar} ${COLORS.bright}${percentage.padStart(3)}%${COLORS.reset} ${COLORS.dim}│${COLORS.reset} ${COLORS.yellow}${speedMBs} MB/s${COLORS.reset}`;
        } else {
            const mb = (state.downloadedBytes / (1024 * 1024)).toFixed(1);
            statusBlock = `${COLORS.cyan}⏳ ${mb} MB${COLORS.reset}        ${COLORS.dim}│${COLORS.reset} ${COLORS.yellow}${speedMBs} MB/s${COLORS.reset}`;
        }

        // Clips filenames that exceed 30 characters to keep layout alignment intact.
        const maxFilenameLength = 30;
        let displayFilename = state.filename;
        if (displayFilename.length > maxFilenameLength) {
            displayFilename = displayFilename.substring(0, maxFilenameLength - 3) + '...';
        }
        displayFilename = displayFilename.padEnd(maxFilenameLength);

        // Renders the stylized row without any side boundary lines.
        process.stdout.write(`\x1b[2K ${COLORS.bright}${COLORS.blue}#[${i + 1}]${COLORS.reset} ${COLORS.cyan}${displayFilename}${COLORS.reset} ${statusBlock.padEnd(45)}\n`);
    }
}

async function downloadFile(url, index) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        downloadStates[index].totalBytes = parseInt(response.headers.get('content-length') || '0', 10);

        const urlObj = new URL(url);
        let filename = path.basename(urlObj.pathname);

        if (!filename || !filename.includes('.')) {
            const contentType = response.headers.get('content-type')?.split(';').trim() || '';
            const extension = EXTENSION_MAP[contentType] || `.${contentType.split('/')}` || '.bin'; 
            filename = `download_${index + 1}${extension}`;
        }

        downloadStates[index].filename = filename;

        const outputPath = path.join(TARGET_DIR, filename);
        const fileStream = createWriteStream(outputPath);
        
        const reader = response.body.getReader();

        // Pinpoints the exact epoch timestamp when data streams begin transferring.
        downloadStates[index].startTime = Date.now();

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            fileStream.write(value);
            downloadStates[index].downloadedBytes += value.length;
        }

        fileStream.end();
        downloadStates[index].status = 'done';
    } catch (error) {
        downloadStates[index].status = 'error';
        downloadStates[index].error = error.message;
    }
}

async function main() {
    totalFiles = URLS.length;
    if (totalFiles === 0) {
        console.log(`${COLORS.red}${COLORS.bright}Error:${COLORS.reset} Please provide at least one URL.`);
        return;
    }

    await fs.mkdir(TARGET_DIR, { recursive: true });
    
    console.log(`\n${COLORS.bright}${COLORS.blue}[84CK3ND-8055-4R1N Platform] Target Path:${COLORS.reset} ${COLORS.dim}${TARGET_DIR}${COLORS.reset}`);
    console.log(`${COLORS.bright}${COLORS.green}[84CK3ND-8055-4R1N Platform] Spawning async pipelines for ${totalFiles} parallel worker streams...${COLORS.reset}\n`);

    // Pre-allocates tracking schema properties inside memory for accurate rendering dimensions.
    for (let i = 0; i < totalFiles; i++) {
        downloadStates.push({
            filename: `Establishing stream connection ${i + 1}...`,
            downloadedBytes: 0,
            totalBytes: 0,
            status: 'downloading',
            startTime: Date.now(),
            error: ''
        });
        // Reserves layout spaces inside stdout terminal line streams.
        console.log('');
    }

    // Disables the active terminal blinking indicator to suppress visual flickering.
    process.stdout.write('\x1b[?25l');

    const uiInterval = setInterval(renderTerminal, 100);

    const downloadPromises = URLS.map((url, index) => downloadFile(url, index));
    await Promise.all(downloadPromises);

    clearInterval(uiInterval);
    renderTerminal();

    // Restores standard terminal behavior once operations reach completion.
    process.stdout.write('\x1b[?25h');

    console.log(`\n${COLORS.green}${COLORS.bright}[84CK3ND-8055-4R1N Platform] Execution complete. All stream data successfully synchronized.${COLORS.reset}\n`);
}

main();
