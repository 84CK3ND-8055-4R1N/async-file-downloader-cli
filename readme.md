# Parallel CLI Downloader

A lightweight, high-performance parallel file downloader for the command line built natively with Node.js. It features real-time concurrent progress bars, dynamic download speed calculations, and automatic file type handling—all achieved with zero third-party dependencies.

![License: MIT](https://img.shields.io/badge/MIT-license-blue)
![Node.js Version](https://img.shields.io/node/v/:packageName/:tag)
![Dependencies: None](https://img.shields.io/badge/dependencies-none-red)

---

## Features

- **Concurrent Operations:** Downloads multiple files simultaneously using non-blocking asynchronous I/O streams.
- **Dynamic Progress Monitoring:** Displays independent status bars, complete with file percentages and real-time network download speeds (MB/s).
- **Zero Dependencies:** Relies entirely on built-in Node.js core modules. No npm install or vendor tracking required.
- **Smart Extension Fallbacks:** Inspects network MIME types (Content-Type) dynamically to assign correct extensions if the target URL lacks an explicit file name.
- **Refined Terminal Layout:** Utilizes clean ANSI sequences to prevent cursor flicker and output duplication.

---

## Prerequisites

To run this tool, you only need Node.js (v18.0.0 or higher) installed on your machine. The implementation leverages the native fetch global API introduced stably in Node 18.

---

## Installation and Setup

1. **Save the Script:** Save the script locally as `downloader.js`.
2. **Make it Executable (Optional - Unix systems):**
   ```bash
   chmod +x downloader.js
   ```

---

## Usage

Run the script using the Node engine, appending any number of URLs separated by spaces:

```bash
node downloader.js <url1> <url2> <url3> ...
```

### Example Command

```bash
node downloader.js \
  https://example.com \
  https://unsplash.com \
  https://w3.org
```

### Destination Folder

Downloaded payloads are automatically saved inside your operating system's native environment download path under a custom subdirectory:
`~/Downloads/Parallel Downloads/`

---

## Interface Preview

The application prints a clean, reactive terminal array mapping out each live worker state independently:

```text
[84CK3ND-8055-4R1N Platform] Target Path: /Users/username/Downloads/Parallel Downloads
[84CK3ND-8055-4R1N Platform] Spawning async pipelines for 3 parallel worker streams...

 #[1] sample.pdf                    ████████████ 100% │ 4.2 MB/s
 #[2] photo-1579546929518...        ██████░░░░░░  52% │ 8.7 MB/s
 #[3] dummy.pdf                     ⏳ 1.2 MB        │ 2.1 MB/s

[84CK3ND-8055-4R1N Platform] Execution complete. All stream data successfully synchronized.
```

---

## Code Structure and License Safety

This application is strictly constructed to adhere to standard community open-source practices:
- **No Licensing Conflicts:** It does not incorporate copyleft libraries.
- **Standard Third-Person Documentation:** Inline comments are strictly detailed in objective third-person descriptions for maintainability.

---

## License

This project is licensed under the **MIT License** under copyright by **84CK3ND-8055-4R1N**. See the top block comment in the source code or the accompanying `LICENSE` file for details regarding distribution and warranty exemptions.
