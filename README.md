# 🚀 Getting Started with QVAC: Building a Local AI Chatbot with React Native and Expo

Welcome to the **Getting Started with QVAC** course repository! Throughout this course, you will learn how to build private, high-performance, on-device AI applications in React Native and Expo using the **QVAC SDK**.

This repository contains all the companion code, starter templates, and complete reference implementations you will need as you follow along.

---

## 📱 Hardware Notice: Physical Device vs. Emulator

> **Important**: QVAC native model inference **does not run inside simulators or emulators**. To run local AI inference and download models, you will need a **physical device** (either iOS or Android). 
> 
> However, you can still use a simulator or emulator to follow along, code, and preview all the UI parts of the application. When you are ready to test real model inference, deploy the build to your physical device.

---

## 🗂️ How This Repository Is Structured

Here is a map of the folders you will be working with throughout the course:

```text
qvac-course/
├── module-01-install-qvac/            # Module 01: Installing & Configuring QVAC
│   ├── starter/                       # Your starting point (plain Expo Router, no QVAC, no Tailwind)
│   ├── finished/                      # Complete setup (QVAC SDK, BareKit, and native config plugins)
│   └── README.md                      # Module 01 guide
│
├── module-02-local-chatbot/           # Module 02: Building a Local On-Device Chatbot
│   ├── starter/                       # Your starting point (model download screen, UI primitives, placeholder home)
│   ├── finished/                      # Complete chatbot (real-time streaming, useChat hook, markdown rendering)
│   └── README.md                      # Module 02 guide
│
└── README.md                          # Main repository overview (this file)
```

---

## 📚 What You Will Learn & Folder Directives

### 🔹 [Module 01: Installing QVAC](module-01-install-qvac)
In this first module, you will learn how to install, configure, and initialize the QVAC runtime in an Expo and React Native project from the ground up.

* **`starter/`** (`module-01-install-qvac/starter`):
  * **What you get**: A clean, minimal Expo project with Expo Router and plain React Native styling. No third-party styling libraries or AI packages are installed.
  * **Your directive**: Start here! You will follow the lesson step-by-step to install `@qvac/sdk`, configure your native plugins in `app.json`, and set up your development build.
* **`finished/`** (`module-01-install-qvac/finished`):
  * **What it implements**: This is your reference for a working installation. You will find:
    * The core runtime dependencies: `@qvac/sdk`, `@qvac/fabric-ios`, `@qvac/fabric-android-arm64`, and `react-native-bare-kit`.
    * Native prebuild configuration via `@qvac/sdk/expo-plugin` and `expo-build-properties` (Android min SDK 29).
    * `qvac.config.json` registering the llamacpp plugin.
    * Background worker bundles and runtime manifests in `qvac/`.
    * Metro configuration with the necessary Node polyfill resolvers.

---

### 🔹 [Module 02: Local Chatbot Application](module-02-local-chatbot)
In this module, you will build a complete offline conversational AI application that runs quantized LLMs directly on your device with real-time token streaming.

* **`starter/`** (`module-02-local-chatbot/starter`):
  * **What you get**: The scaffolding to start building your chatbot right away.
    * Model download screen (`src/app/models_download.tsx`) to browse HuggingFace GGUF models.
    * Chat input bar component (`src/components/chat-input.tsx`) with send and stop button states.
    * Tailwind CSS / NativeWind v4 styling and UI primitives (`Card`, `Button`, `Input`, `SearchBar`).
    * Model query service (`src/lib/services/models.service.ts`).
    * A placeholder Hello World home screen (`src/app/index.tsx`) with model availability checks.
  * **What you will build**:
    1. **`model-element.tsx`**: You will code the model download card and display download progress.
    2. **`message-element.tsx`**: You will build the chat message bubble rendering markdown, headers, and code blocks.
    3. **`useChat.ts`**: You will write the custom React hook that loads models onto the GPU, streams completion tokens, cancels queries, and unloads models to free device memory.
    4. **Main Chat Screen**: You will assemble all the components into `src/app/index.tsx`.
* **`finished/`** (`module-02-local-chatbot/finished`):
  * **What it implements**: The complete reference project. Inspect this whenever you want to compare your code or see the fully functional chatbot in action.

---

## 🛠️ Prerequisites: What You Will Need

Before you begin, make sure your development machine is ready:

- **A Physical Device (iOS or Android)**: You will need this to run on-device AI inference and test local models.
- **A Simulator or Emulator**: You can use this during the lessons to build, preview, and tweak your UI layouts.
- **macOS**: Required if you want to build for iOS simulators or iOS physical devices.
- **Node.js**: v18 or higher.
- **npm**: We use standard npm across all modules in this course.
- **Xcode** (for iOS builds) and/or **Android Studio** (with Android SDK 29+ and NDK configured).

> **Why you cannot use Expo Go**: Local AI requires native C++ inference libraries that are not bundled into standard Expo Go. You will be using **Expo Development Builds** (`npx expo run:ios` or `npx expo run:android`).

---

## 🚀 How to Run Any of the Projects

Whenever you want to run either a `starter` or `finished` project, follow these simple steps:

### 1. Open your terminal and navigate to the project folder
```bash
# If you want to start building Module 2:
cd module-02-local-chatbot/starter

# Or if you want to test the Module 2 finished app:
cd module-02-local-chatbot/finished
```

### 2. Install dependencies
```bash
npm install
```

### 3. Generate your native project files
```bash
npx expo prebuild --clean
```

### 4. Run the app

**To run on your physical device (required for AI inference):**
```bash
# Run on connected iOS device:
npx expo run:ios --device

# Run on connected Android device:
npx expo run:android --device
```

**To run on a simulator/emulator (for UI development):**
```bash
# iOS simulator:
npx expo run:ios

# Android emulator:
npx expo run:android
```

### 5. Start the development server
```bash
npx expo start
```

---

## 💡 Quick Tips for the Course

- **Watch your context size (`ctx_size`)**: Mobile devices have limited RAM compared to laptops. We recommend keeping your context size around 2048 tokens to keep memory usage safe.
- **Model Storage**: Models you download are stored locally in your app sandbox. Use the download screen in Module 02 to manage downloaded weights.
- **When adding native packages**: Always run `npx expo prebuild --clean` if you update native plugins or dependencies before recompiling.
