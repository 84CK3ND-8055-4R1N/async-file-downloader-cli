# 🚀 Parallel CLI Downloader

A lightweight, high-performance parallel file downloader for the command line built natively with Node.js. It features real-time concurrent progress bars, dynamic download speed calculations, and automatic file type handling—all achieved with **zero third-party dependencies**.

![License: MIT](https://shields.io)
![Node.js Version](https://shields.io)
![Dependencies: None](https://shields.io)

---

## ✨ Features

- **Concurrent Operations:** Downloads multiple files simultaneously using non-blocking asynchronous I/O streams.
- **Dynamic Progress Monitoring:** Displays independent status bars, complete with file percentages and real-time network download speeds (`MB/s`).
- **Zero Dependencies:** Relies entirely on built-in Node.js core modules. No `npm install` or vendor tracking required.
- **Smart Extension Fallbacks:** Inspects network MIME types (`Content-Type`) dynamically to assign correct extensions if the target URL lacks a explicit file name.
- **Refined Terminal Layout:** Utilizes clean ANSI sequences to prevent cursor flicker and output duplication.

---

## 📋 Prerequisites

To run this tool, you only need **Node.js (v18.0.0 or higher)** installed on your machine. The implementation leverages the native `fetch` global API introduced stably in Node 18.

---

## 🚀 Installation & Setup

1. **Clone or Save the Script:** Clone your repository or simply save the script locally as `download.js`.
2. **Make it Executable (Optional - Unix systems):**
   ```bash
   chmod +x download.js
   ```

---

## 💻 Usage

Run the script using the Node engine, appending any number of URLs separated by spaces:

```bash
node download.js <url1> <url2> <url3> ...
```

### Example Command

```bash
node download.js \
  https://example.com \
  https://unsplash.com \
  https://w3.org
```

### Destination Folder

Downloaded payloads are automatically saved inside your operating system's native environment download path under a custom subdirectory:
`~/Downloads/Parallel Downloads/`

---

## 🎨 Interface Preview

The application prints a clean, reactive terminal array mapping out each live worker state independently:

```text
📁 Target Folder: /Users/username/Downloads/Parallel Downloads
🚀 Launching parallel engine for 3 target payload(s)...

 #[1] sample.pdf                    ████████████ 100% │ 4.2 MB/s
 #[2] photo-1579546929518...        ██████░░░░░░  52% │ 8.7 MB/s
 #[3] dummy.pdf                     ⏳ 1.2 MB        │ 2.1 MB/s

✨ Task complete! All files processed without conflicts.
```

---

## 📜 Code Structure & License Safety

This application is strictly constructed to adhere to standard community open-source practices:
- **No Licensing Conflicts:** It doesn't incorporate copyleft libraries.
- **Standard Third-Person Documentation:** Inline comments are strictly detailed in objective third-person descriptions for maintainability.

---

## ⚖️ License

This project is licensed under the **MIT License**. See the top block comment in the source code or the accompanying `LICENSE` file for legal expressions regarding distribution and warranty exemptions.
