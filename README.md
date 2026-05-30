# SilentGuard AI 🛡️
### Behavioral Spyware & Anomaly Detection Suite
**Cross-platform protection for Windows · macOS · Linux · Android using AI (Autoencoders + Random Forest) — no signature dependency**

---

## 📌 What is SilentGuard AI?
SilentGuard AI is a privacy-focused, open-source tool that detects spyware, stalkerware and other stealth surveillance software by analyzing behavior instead of known file hashes.

It learns what "normal" looks like on your computer/phone and flags unusual patterns such as:
- unexpected CPU / memory / network spikes
- suspicious process behavior
- dangerous Android permission combinations
- abnormal sensor / background activity

---

## ✨ Main Features
- **Zero-day & unknown spyware detection**: Finds zero-day threats by correlation of behavioral anomalies.
- **Personalized AI model**: Personalized AI model trained on your normal usage patterns.
- **Desktop telemetry**: Real-time process & resource monitoring using `psutil`.
- **Android protection**: App list analysis, dangerous permissions scanning, and ADB-based analytics.
- **One adaptive dashboard**: Built with Streamlit — works seamlessly on both PC and mobile devices.
- **Professional notifications**: High-fidelity AI-generated threat notifications.
- **Process Terminations**: Option to kill suspicious processes on desktop.
- **Cross-platform**: Native compatibility across Windows, macOS, Linux, and Android.

---

## 🚀 Quick Start (most users)

### 1. Clone repository
```bash
git clone https://github.com/VekariaDharmesh/silentguard-ai.git
cd silentguard-ai
```

### 2. Create Virtual Environment
- **Linux / macOS**:
  ```bash
  python3 -m venv venv
  source venv/bin/activate
  ```
- **Windows**:
  ```powershell
  python -m venv venv
  .\venv\Scripts\activate
  ```

### 3. Install Dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Train Your Personal AI Model (Recommended)
- **Step 1**: Record normal usage (5–10 minutes)
  ```bash
  python data_collector.py
  ```
- **Step 2**: Normalize data
  ```bash
  python prepare_data.py
  ```
- **Step 3**: Train Autoencoder model
  ```bash
  python train_model.py
  ```
This generates `autoencoder_model.pth`.

### 5. Run Application
- **Recommended** (shows IP automatically):
  ```bash
  chmod +x run_app.sh
  ./run_app.sh
  ```
- **Or manually**:
  ```bash
  streamlit run app.py --server.address=0.0.0.0 --server.port=8501
  ```

Open in browser:
- Local: **[http://localhost:8501](http://localhost:8501)**
- From phone (same WiFi): **[http://192.168.x.x:8501](http://192.168.x.x:8501)**

---

## 📂 Project Structure
```
silentguard-ai/
├── app.py
├── run_app.sh
├── ai_engine.py
├── desktop_ai_model.py
├── desktop_security.py
├── android_monitor.py
├── notification_service.py
├── data_collector.py
├── prepare_data.py
├── train_model.py
├── requirements.txt
├── README.md
└── autoencoder_model.pth (generated)
```

---

## 🛠️ Full Setup Guide

### Requirements
- Python 3.9 – 3.11
- Git
- ADB (for Android scanning)
  - [Download ADB platform-tools](https://developer.android.com/tools/releases/platform-tools)
  - Add `adb` to your system PATH.

### Setup Steps
1. Clone repository
2. Create virtual environment
3. Install dependencies
4. Train AI model (recommended)
5. *(Optional)* Setup Android:
   - Enable **Developer Options** on your phone
   - Enable **USB Debugging**
   - Run: `adb devices`
6. Launch dashboard: `./run_app.sh`

---

## 🔧 Typical Usage

### Desktop Scan
1. Open the dashboard.
2. Click **Scan Processes**.
3. Risk scores > 70% will be highlighted in warning categories.

### Android Scan
1. Connect phone via USB or WiFi ADB.
2. Click **Scan Android**.
3. View app lists + dangerous permission patterns.

### Terminate Suspicious Process
1. Click **Terminate**.
2. *Note: May require administrative / sudo privileges.*

---

## ⚠️ Notes & Limitations
- Not a replacement for commercial antivirus suites.
- Best accuracy requires local personal training logs.
- Android scanning requires an active ADB connection.
- Process termination requires elevated system privileges.
- CPU-only model execution (no GPU required).
- Basic file scanning (can be expanded in future versions).

---

## 🛠️ Troubleshooting

| Problem | Solution |
| :--- | :--- |
| **`adb` not found** | Install ADB and add to system environment PATH. |
| **No threats detected** | Make sure you train the autoencoder model first. |
| **Too many false positives** | Record a longer period of normal usage. |
| **Cannot open on phone** | Make sure you run with `--server.address=0.0.0.0`. |
| **Torch errors** | Install the CPU-specific PyTorch distribution. |
| **Permission denied** | Run terminal with administrative / sudo privileges. |

*Install Torch CPU manually if needed:*
```bash
pip install torch --index-url https://download.pytorch.org/whl/cpu
```

---

## 🔮 Future Improvements
- iOS limited monitoring (network behavior analytics).
- Active camera / microphone detection alerts.
- False-positive reduction classifiers.
- Native system dark mode UI toggles.
- PDF / HTML printable security reports.
- Multi-device shared AI threat modeling.

---

## 📄 License
This project is licensed under the [MIT License](LICENSE) — free to use, modify, and distribute.

---

## ❤️ Contributing
Pull requests are welcome! We are especially looking for help on:
- Improved AI autoencoder modeling
- Android threat indicators
- Streamlit UI/UX polishes
- False-positive reduction filters

---

## 👨‍💻 Author
**Dharmesh Vekaria**  
Anand, Gujarat · 2025–2026  

*Focused on privacy, open source, and modern behavioral threat detection.*

---

<p align="center">
  <b>🛡️ Stay Safe · Stay Private</b>
</p>
