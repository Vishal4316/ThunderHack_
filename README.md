# ⚡ ThunderHack – Node.js System Information Extractor & Beacon Tool

# 🎯 Overview

ThunderHack is a modular JavaScript-based system information extraction and telemetry tool designed to gather detailed runtime and operating system metadata from any machine where it executes.

Built with:

* Cross-platform compatibility (Windows/Linux/macOS)
* Robust error handling
* Lightweight background execution
* Modular architecture

The tool silently collects high-value system insights such as:

* OS details
* CPU specifications
* RAM usage
* Uptime information
* Environment file metadata (`.env`, `.npmrc`, etc.)

Collected data is refreshed every **5 seconds** by default (configurable) and stored locally in `reports.log`.

Perfect for hackathon demonstrations requiring:

* Clean architecture
* Stable execution
* Modular Node.js design
* Real-world telemetry workflows

---

# 🧱 Project Structure

```text id="k9m2fh"
ThunderHack/
├── index.js              # Main orchestrator (Entry Point)
├── config.json           # Configuration file
├── utils/
│   └── logger.js         # Colorful timestamped logging helper
│
└── src/
    ├── system-info.js    # OS & Runtime Metadata Collector
    ├── env-scanner.js    # Secret File Scanner (.env, .npmrc)
    ├── c2-client.js      # HTTP POST + Local Fallback Logger
    └── persistence.js    # Self-Repair / Startup Hook Injector

# Optional:
# reports.log             # Auto-generated snapshot log file
```

---

# 🎯 Core Functionality

## 1️⃣ System Snapshot Collection

On every execution, ThunderHack gathers:

* Platform name (`win32`, `linux`, `darwin`)
* CPU architecture & model
* Logical CPU core count
* Free memory (RAM)
* Hostname
* System uptime
* Node.js version
* User home directory

This information is collected using Node.js OS APIs with fallback handling for compatibility.

---

## 2️⃣ Environment File Scanner

The scanner searches common secret/configuration locations such as:

* `.env`
* `.npmrc`
* `.aws`
* Other developer environment files

For each discovered file:

* SHA256 hashes are calculated
* Safe preview snippets are generated
* Large files are handled efficiently without excessive memory usage

---

## 3️⃣ Beacon Loop with Dual Logging Mode

A background loop runs every configurable interval (`scan_interval`) and performs:

* Fresh system snapshot collection
* Environment scanning
* Optional HTTP POST transmission to a remote endpoint
* Local JSON logging into `reports.log`

Even during network interruptions, local logging continues uninterrupted.

---

## 4️⃣ Persistence / Self-Repair Hooks

ThunderHack attempts to establish automatic startup execution:

### Windows

Creates startup batch scripts inside:

```text id="c3u1qk"
%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup
```

### Linux / macOS

Appends startup commands into:

```text id="y1m3ra"
~/.bashrc
~/.zshrc
```

This enables automatic execution after reboot.

---

# 🛠️ How to Run

# Option A — Local Mode Only (Recommended)

Ideal for:

* Hackathon submissions
* Local testing
* Safe offline execution

---

## Step 1: Configure `config.json`

```json id="x9l4tq"
{
  "scan_interval": 5000,
  "output_file": "./reports.log",
  "c2_url": null,
  "enable_remote_c2": true
}
```

Leaving `"c2_url": null` enables local-only mode.

---

## Step 2: Launch the Application

```powershell id="v7z2em"
node index.js
```

---

## Step 3: Observe Runtime Output

Example console output:

```text id="d2r7pa"
[INFO] Initial system snapshot collected.
[C2Client] Appended row to reports.log.
[Beacon] Next scan scheduled in 5000ms.
```

---

## Step 4: Inspect Collected Data

Open `reports.log`.

Example payload:

```json id="m6f1wx"
{
  "timestamp": "2026-06-21T16:59:22.498Z",
  "system_data": {
    "platformName": "win32"
  },
  "env_scans_count": 0
}
```

---

# 🌐 Option B — Remote C2 Mode (Optional)

Remote telemetry mode allows sending data to an external dashboard/server.

Requirements:

* Running `server.js`
* Valid `c2_url` inside `config.json`

Example:

```json id="h8u4az"
{
  "c2_url": "http://localhost:3000/api/collect"
}
```

This mode is optional and not required for standard submissions.

---

# ⏸️ Shutdown & Cleanup

## Manual Shutdown

Press:

```text id="w4k8ns"
Ctrl + C
```

Expected final logs:

```text id="u1d9fj"
[MAIN] Received SIGINT...
[C2Client] Appended final row to reports.log.
```

---

## Shutdown Marker Example

```text id="b7v5ko"
--- SHUTDOWN LOG ---
Timestamp: 2026-06-XXTXX:XX:XXZ
Status: Clean Shutdown
```

---

# 🧹 Removing Persistence Hooks

## Windows Cleanup

Delete startup scripts from:

```text id="n4q8tx"
%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup
```

Look for files beginning with:

```text id="p9m1lh"
ThunderHack-*
```

---

## Linux/macOS Cleanup

Edit shell profiles:

```bash id="e6j2dr"
nano ~/.bashrc
nano ~/.zshrc
```

Remove/comment any ThunderHack startup lines.

---

# 🧪 Debugging Tips

## Issue: Failed to Parse `config.json`

### Fix

Ensure:

* `config.json` exists beside `index.js`
* JSON syntax is valid
* No trailing commas exist
* `c2_url` is either valid or `null`

---

## Issue: Too Much Console Output

Increase scan interval:

```json id="r5k3mc"
{
  "scan_interval": 8000
}
```

Recommended range:

* `5000ms` → Faster updates
* `6000–8000ms` → Cleaner output

---

# 📊 Data Captured Per Snapshot

Each execution cycle stores:

* Timestamp
* Platform details
* CPU information
* Node.js version
* Memory usage (RSS)
* System uptime
* Environment scan count
* Optional SHA256 hashes
* Optional preview snippets

---

# 🚀 Technical Highlights

This project demonstrates:

* Node.js OS APIs
* Background telemetry loops
* Persistent logging systems
* Cross-platform scripting
* File system enumeration
* Runtime diagnostics
* Lightweight persistence mechanisms
* Structured JSON telemetry pipelines

---
