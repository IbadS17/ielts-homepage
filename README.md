# IELTS Institute Homepage 🎓

A modern, responsive homepage for a fictional IELTS Institute built with React.js and Tailwind CSS, featuring a beautiful dark/light mode toggle.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 🚀 Quick Start

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ielts-homepage
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
npm run build
```

Builds the app for production to the `build` folder with optimized performance.

## 🎨 Features

- ✨ **Modern Design**: Clean, professional UI with smooth animations
- 🌙 **Dark/Light Mode**: Beautiful toggle with system preference detection
- 📱 **Fully Responsive**: Perfect on desktop, tablet, and mobile devices
- ⚡ **Fast Performance**: Optimized React components and Tailwind CSS
- 🎯 **SEO Ready**: Semantic HTML structure and proper accessibility
- 🔧 **Easy Maintenance**: Well-organized component structure

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation with dark mode toggle
│   ├── Hero.js            # Main landing section
│   ├── Features.js        # IELTS features showcase
│   ├── Testimonials.js    # Student success stories
│   ├── Footer.js          # Site footer with links
│   └── DarkModeToggle.js  # Reusable toggle component
├── contexts/
│   └── DarkModeContext.js # Dark mode state management
├── App.js                 # Main application component
└── index.js              # Application entry point
```

## 🎯 Design Choices & Architecture

### **Dark Mode Implementation**

- **Context API Pattern**: Centralized state management using React Context
- **Local Storage Persistence**: User preference saved across sessions
- **System Theme Detection**: Automatically detects user's OS theme preference
- **Class-based Strategy**: Uses Tailwind's `dark:` prefix for efficient styling

### **Component Architecture**

- **Functional Components**: Modern React with hooks for better performance
- **Single Responsibility**: Each component handles one specific section
- **Reusable Components**: Toggle component can be used anywhere in the app
- **Props Interface**: Clean prop passing for customization

### **Styling Strategy**

- **Utility-First CSS**: Tailwind CSS for rapid, consistent development
- **Design System**: Consistent color palette and spacing throughout
- **Responsive Design**: Mobile-first approach with breakpoint-specific styling
- **Smooth Transitions**: 300ms transitions for professional feel

### **User Experience Decisions**

- **Gradient Backgrounds**: Eye-catching hero section with preserved gradients in dark mode
- **Professional Toggle**: Animated sun/moon icons with smooth state transitions
- **Accessible Design**: Proper ARIA labels, focus states, and keyboard navigation
- **Loading Performance**: Optimized images and minimal dependencies

### **Technical Considerations**

- **SEO Optimization**: Semantic HTML structure and proper heading hierarchy
- **Performance**: Efficient re-renders with proper React patterns
- **Maintainability**: Clear file organization and component separation
- **Cross-browser**: Compatible with modern browsers

## 🌟 Key Components

### Dark Mode Toggle

- Professional switch design with animated icons
- Smooth transitions and hover effects
- Accessible with proper ARIA attributes
- Available in two sizes (regular and large)

### Responsive Navigation

- Mobile hamburger menu with smooth animations
- Desktop horizontal layout with proper spacing
- Integrated dark mode toggle in both layouts

### Hero Section

- Eye-catching gradient backgrounds
- Student illustration from public assets
- Call-to-action buttons with hover effects
- Responsive text sizing and layout

### Features Cards

- Grid layout with consistent spacing
- Icon integration with proper sizing
- Hover effects and smooth transitions
- Dark mode compatible styling

### Testimonials Section

- Student success stories with ratings
- Statistics display with animated counters
- Flag emojis for international appeal
- Card-based layout with shadows

## 🛠️ Available Scripts

- `npm start` - Runs development server
- `npm build` - Creates production build
- `npm test` - Runs test suite
- `npm eject` - Ejects from Create React App (one-way operation)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎨 Color Palette

### Light Mode

- Primary: Blue (#3B82F6)
- Background: White (#FFFFFF)
- Text: Gray shades (#1F2937, #6B7280, #9CA3AF)

### Dark Mode

- Primary: Light Blue (#60A5FA)
- Background: Dark Gray (#111827, #1F2937)
- Text: Light Gray shades (#F9FAFB, #D1D5DB, #9CA3AF)

## 🚀 Future Enhancements

- [ ] Animation library integration (Framer Motion)
- [ ] Course booking functionality
- [ ] Multi-language support
- [ ] PWA capabilities
- [ ] Advanced animations and micro-interactions

## 📄 License

This project is created for educational purposes as part of an assignment.

---

Made with ❤️ for IELTS students worldwide
