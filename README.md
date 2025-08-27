# KBTG React Application 🚀

A modern React application built with Vite, TypeScript, and Tailwind CSS featuring a beautiful gradient design and custom datepicker component.

## 🌟 Preview

### 🚀 Live Demo
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge&logo=vercel)](https://aiex-kbtg.vercel.app)

> **Note**: The live demo will be available once deployed. For now, you can run it locally using the quick start guide below.

### 📸 Screenshot
![KBTG React App](https://via.placeholder.com/800x600/4F46E5/FFFFFF?text=KBTG+React+Application+Preview)

*Beautiful gradient background with interactive datepicker component*

### 🎥 Features Preview
- 🎨 **Gradient Background**: Smooth blue-to-purple transition
- 📅 **Interactive Datepicker**: Click to open calendar
- ✨ **Animations**: Bounce effect on main title
- 🎯 **Responsive Design**: Works on all devices

## ✨ Features

- **🎨 Modern Design**: Beautiful blue-to-purple gradient background
- **📅 Custom Datepicker**: Interactive calendar component converted from Vue to React
- **⚡ Fast Development**: Built with Vite for lightning-fast HMR
- **🔷 TypeScript**: Full type safety and better developer experience
- **🎭 Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **📱 Responsive**: Works perfectly on all device sizes
- **🎯 Accessible**: Built with accessibility best practices

## 🚀 Quick Start

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/boomwarinthorn/aiex.git
   cd aiex
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173/
   ```

## 🛠️ Tech Stack

| Technology | Description |
|------------|-------------|
| ⚛️ **React 19** | Modern JavaScript library for building user interfaces |
| 🔷 **TypeScript** | Typed superset of JavaScript for better development experience |
| ⚡ **Vite** | Next-generation frontend build tool with lightning-fast HMR |
| 🎭 **Tailwind CSS** | Utility-first CSS framework for rapid UI development |
| 📅 **Custom Components** | Hand-crafted datepicker component with full functionality |

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🚀 Deployment

This project can be deployed to various platforms:

### GitHub Pages (Automated)
The project is automatically deployed to GitHub Pages via GitHub Actions when you push to the main branch.

### Vercel (One-Click Deploy)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/boomwarinthorn/aiex)

### Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/boomwarinthorn/aiex)

### Manual Deployment
1. Build the project: `npm run build`
2. Upload the `dist` folder to your hosting provider

## 🎯 Project Structure

```
src/
├── components/
│   └── Datepicker.tsx    # Custom datepicker component
├── App.tsx               # Main application component
├── App.css              # Application styles
├── index.css            # Global styles with Tailwind imports
└── main.tsx             # Application entry point
```

## 🌈 Component Features

### Datepicker Component
- ✅ Month and year navigation
- ✅ Interactive calendar grid
- ✅ Date selection with visual feedback
- ✅ Click outside to close functionality
- ✅ Hover effects and smooth transitions
- ✅ TypeScript support with proper interfaces
- ✅ Fully responsive design

## 🎨 Design Highlights

- **Gradient Background**: Stunning blue-to-purple gradient
- **Typography**: Large, bold text with bounce animation
- **Interactive Elements**: Smooth hover transitions
- **Modern UI**: Clean, minimal design with proper spacing
- **Color Scheme**: Professional blue theme with high contrast

## 🔧 Development

### Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.strictTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/boomwarinthorn/aiex/issues).

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)

---

<div align="center">
  <strong>Made with ❤️ for KBTG</strong>
</div>
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
