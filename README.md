# ⚡ React Vite Boilerplate (2025 Edition)

A **highly scalable, production-ready** boilerplate for modern web applications using **React 19**, **Vite 7**, **Redux Toolkit**, **Zustand**, **React Router 7**, **TypeScript**, and **Tailwind CSS 4.1**.  

This template is preconfigured with everything needed to build **enterprise-grade web apps** — focusing on performance, developer experience, accessibility, and scalability.

---

## 🚀 Features & Tech Stack

- ⚛️ **React 19** – Latest ecosystem features  
- ⚡ **Vite 7** – Lightning-fast builds & HMR  
- 🔷 **TypeScript** – Strict typing everywhere  
- 🎨 **Tailwind CSS 4.1** – As a Vite plugin (`@tailwindcss/vite`)  
- 🧩 **Redux Toolkit** – Centralized state management  
- 🪶 **Zustand** – Lightweight UI/local state  
- 🧭 **React Router 7** – Nested layouts, guards, lazy routes  
- 🌍 **i18next** – Internationalization (i18n)  
- 🔐 **Authentication** – Login, Signup, Reset Password, Logout  
- 🧱 **RBAC** – Role-based Access Control with Protected Routes  
- 🧰 **Reusable UI Components** – Buttons, Modals, Inputs, etc.  
- 🌓 **Theme System** – Light/Dark/System mode with persistence  
- 📲 **PWA Ready** – Best-in-class performance  
- 🧹 **Code Quality** – ESLint, Prettier, Husky, lint-staged  

---

## 📦 Project Structure

<details>
<summary>📁 Click to view project tree</summary>

```
.
├── src/
│   ├── app/
│   │   ├── store.ts
│   │   └── router.tsx
│   ├── components/
│   │   ├── layout/        # Navbar, Sidebar, AuthLayout, DashboardLayout
│   │   ├── forms/         # Input, Select, Checkbox, Switch, FileUploader, etc.
│   │   ├── ui/            # Button, Modal, Toast, Spinner, Avatar, etc.
│   ├── hooks/             # useAuth, useTheme, usePagination, etc.
│   ├── pages/             # Home, Login, Signup, Dashboard, Settings, Profile, NotFound
│   ├── stores/            # Zustand UI state, themeSlice, settingsSlice
│   ├── types/             # auth.types.ts, etc.
│   ├── lib/               # i18n.ts, utils.ts, axios config, etc.
│   ├── styles/            # globals.css
│   └── main.tsx           # Entry (imports CSS)
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
├── .eslintrc.json
├── .prettierrc.json
└── README.md
```
</details>

---

## 💡 Why This Boilerplate?

This template is the result of years of full-stack engineering experience — designed to help you:

- 🚀 Start projects instantly — zero setup needed  
- 🧱 Scale to enterprise-level architectures  
- 💪 Follow modern 2025 React best practices  
- 🧠 Improve developer experience and team productivity  
- 🌐 Ensure accessibility (a11y), performance, and SEO from day one  

---

## 🎨 UI Components

| Category | Components |
|-----------|-------------|
| **Form** | Input, Textarea, Select, Checkbox, Radio, Switch, DatePicker, FileUploader, Autocomplete |
| **Navigation** | Navbar, Sidebar, Breadcrumbs, DashboardLayout, AuthLayout |
| **Feedback** | Modal, Drawer, Tooltip, Popover, Alert, Toast, Spinner, Skeleton |
| **Data Display** | Table (sortable/paginated), Card, Avatar, Badge, ProgressBar, Tabs, Accordion |
| **Utilities** | EmptyState, ConfirmDialog, TagInput |
| **Theme & Settings** | ThemeSwitcher, LanguageSelector, FontSizeController |
| **Analytics Widgets** | LineChart, BarChart, PieChart, StatsCard, DataSummaryWidget |

---

## 🧠 State & Service Architecture

- 🧩 **Redux Toolkit** – Slices for Auth, Theme, Settings, Notifications  
- ⚙️ **RTK Query** – Server state, caching, and data fetching  
- 🪶 **Zustand** – Lightweight store for UI state (modals, sidebar, etc.)  
- 🔁 **Custom Hooks** – `useAuth`, `useTheme`, `useNotifications`, `usePagination`  
- 🌐 **Service Layer** – Centralized `axiosInstance`, Auth/User/Product services  
- 📡 **Endpoints** – Centralized API config for maintainability  

---

## 🏁 Routing & Layouts

- 🔀 **React Router v7** – Nested routes & layout-based routing  
- ⏳ **Lazy Loading & Code Splitting**  
- 🧱 **DashboardLayout / AuthLayout**  
- 🔒 **Protected & Role-Based Routes**  

---

## 🔐 Authentication Flow

- ✅ Login / Signup / Logout / Forgot & Reset Password  
- 🔑 JWT persisted in Redux + LocalStorage  
- 🔄 Auto user loading and token refresh  
- 🔍 Built-in validation, error handling, and protected navigation  

---

## 🌏 Internationalization (i18n)

- 🌍 **i18next** integrated  
- 🈯 Dynamic **Language Selector**  
- 💾 Language preference persisted across sessions  

---

## ✨ Theming System

- 🌗 **Light / Dark / System modes** (persistent)  
- 🎨 Tailwind variables for easy brand customization  
- 🕌 **RTL (Right-to-Left)** support for Arabic & other languages  

---

## 🛠️ Developer Experience

- 🧹 **ESLint + Prettier** – Clean and consistent code  
- 🧑‍💻 **Husky + lint-staged** – Pre-commit checks  
- ⚡ **Vite 7** – Blazing fast builds & HMR  
- 🧱 **TypeScript strict mode**  
- 🔍 **Absolute Imports** via `@/` alias  
- 📲 **PWA-ready** configuration  

---

## 📝 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/vite-react-boilerplate.git
cd vite-react-boilerplate

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Build for production
npm run build
```

---

## 🎨 Tailwind Setup (2025+ Vite Integration)

✅ **No PostCSS required.** Uses the new `@tailwindcss/vite` plugin.

### `vite.config.ts`
```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

### `src/styles/globals.css`
```css
@import "tailwindcss";
```

That’s it. Tailwind 4+ is fully integrated into Vite.

---

## 🧪 Example Usage

Browse the `/pages` and `/components` directories for:
- 🔑 Auth flow (Login / Signup / Forgot Password)
- 🧭 Dashboard with Layout & Sidebar
- ⚙️ Settings and Profile Pages
- 🧩 Fully reusable UI components

---

## 🤝 Contributing

Contributions are welcome! 🎉  
Please follow linting and formatting rules before creating a PR.

```bash
npm run lint
npm run format
```

---

## 📃 License

**MIT License** © 2025 `https://github.com/wazeer1`
Built with ❤️ using React, Vite, and Tailwind CSS.

---

## 🙏 Credits

Thanks to the open-source communities behind:
> **React**, **Vite**, **Tailwind CSS**, **Redux Toolkit**, **Zustand**, **React Router**, and **i18next**

---
