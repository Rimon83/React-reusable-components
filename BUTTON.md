🎯 Animated Button Component
A highly customizable, accessible, and animated button component built with React, TypeScript, Tailwind CSS, and Framer Motion. Perfect for modern web applications with smooth animations and professional UX.

✨ Features

🎨 Multiple Variants - Primary, secondary, danger, success, warning, ghost, link
📏 Flexible Sizing - xs, sm, md, lg, xl sizes
🎭 Advanced Animations - Built-in presets and custom Framer Motion support
💫 Ripple Effects - Material-design inspired ripple animations
⚡ Loading States - Built-in loading spinners and states
🎯 Icon Support - Lucide icons with flexible positioning
♿ Accessible - Full keyboard navigation and ARIA support
📱 Responsive - Works perfectly on all devices
🛡 TypeScript - Fully typed for better developer experience

📦 Installation

Prerequisites
Make sure you have the following dependencies installed in your project:

```
npm install react react-dom class-variance-authority tailwindcss tailwind-merge
npm install -D typescript @types/react @types/react-dom
npm install framer-motion lucide-react

```

Install the Component

Copy the Button.tsx file into your components directory
Make sure your Tailwind CSS is properly configured

🚀 Quick Start

```
import Button from './components/Button';
import { DownloadIcon } from 'lucide-react';

function App() {
  return (
    <div className="p-6 space-y-4">
      <Button variant="primary" size="lg">
        Get Started
      </Button>
      
      <Button variant="secondary" icon={DownloadIcon}>
        Download Now
      </Button>
      
      <Button variant="danger" loading>
        Deleting...
      </Button>
    </div>
  );
}

```

📖 API Reference
Props
## ⚡ Button Component Props

| 🧩 **Prop**           | 🧠 **Type**                                                                                   | 🎯 **Default**     | 💬 **Description**                                   |
|------------------------|-----------------------------------------------------------------------------------------------|--------------------|------------------------------------------------------|
| **variant**            | `primary` ｜ `secondary` ｜ `danger` ｜ `success` ｜ `warning` ｜ `ghost` ｜ `link`           | `primary`          | Button style variant                                 |
| **size**               | `xs` ｜ `sm` ｜ `md` ｜ `lg` ｜ `xl` | `circle`                                                         | `md`               | Button size                                          |
| **width**              | `auto` ｜ `full` ｜ `fit`                                                                    | `auto`             | Width behavior                                       |
| **rounded**            | `none` ｜ `sm` ｜ `md` ｜ `lg` ｜ `full`                                                     | `md`               | Border radius                                        |
| **shadow**             | `none` ｜ `sm` ｜ `md` ｜ `lg`                                                               | `sm`               | Shadow intensity                                     |
| **loading**            | `boolean`                                                                                    | `false`            | Loading state                                        |
| **disabled**           | `boolean`                                                                                    | `false`            | Disabled state                                       |
| **icon**               | `LucideIcon` ｜ `ReactNode`                                                                  | `-`                | Icon component                                       |
| **iconPosition**       | `left` ｜ `right`                                                                            | `left`             | Icon position                                        |
| **circleSize**             | `sm` ｜ `md` ｜ `lg` ｜ `none`                                                               | `none`             | Circular button variant                              |
| **animationPreset**    | `scale` ｜ `lift` ｜ `glow` ｜ `shake`                                                       | `-`                | Built-in animation preset                            |
| **animation**          | `none` ｜ `pulse` ｜ `bounce`                                                                | `none`             | Custom animation type                                |
| **initial**            | `Object`                                                                                     | `-`                | Framer Motion `initial` prop                         |
| **animate**            | `Object`                                                                                     | `-`                | Framer Motion `animate` prop                         |
| **transition**         | `Object`                                                                                     | `-`                | Framer Motion `transition` prop                      |
| **whileHover**         | `Object`                                                                                     | `-`                | Framer Motion `whileHover` prop                      |
| **whileTap**           | `Object`                                                                                     | `-`                | Framer Motion `whileTap` prop                        |
| **whileInView**        | `Object`                                                                                     | `-`                | Framer Motion `whileInView` prop                     |
| **viewport**           | `Object`                                                                                     | `-`                | Framer Motion `viewport` options                     |
| **onClick**            | `function`                                                                                   | `-`                | Click handler                                        |
| **loadingText**        | `string`                                                                                     | `"Loading..."`     | Text displayed while loading                         |
| **children**           | `React.ReactNode`                                                                            | `-`                | Button label or content                              |
| **...props**           | `ButtonHTMLAttributes<HTMLButtonElement>`                                                    | `-`                | Any valid button HTML attributes                     |

---

Framer Motion Props

All Framer Motion props are supported for custom animations:

```
<Button
  variant="primary"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Animated Button
</Button>

```
🎭 Animation Presets

``` 
# Scale (Default)
<Button animationPreset="scale">Scale Animation</Button>
# Lift
<Button animationPreset="lift">Lift on Hover</Button>
# Glow
<Button animationPreset="glow">Glow Effect</Button>
# Shake
<Button animationPreset="shake">Shake on Hover</Button>

```
💡 Usage Examples
Basic Buttons

```
<Button variant="primary">Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="danger">Danger Button</Button>
<Button variant="success">Success Button</Button>
<Button variant="warning">Warning Button</Button>
<Button variant="ghost">Ghost Button</Button>
<Button variant="link">Link Button</Button>

```

With Icons

```
import { DownloadIcon, TrashIcon, StarIcon } from 'lucide-react';
import Button from './_components/Button';

function App() {
  const items = ["Home", "Contact", "About"]

  return (
    <div className="w-[500px] mx-auto flex flex-col gap-3 p-6 space-y-4">
      // Staggered animation in list
      {items.map((item, index) => (
        <Button
          key={index}
          variant="secondary"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{
            scale: 1.05,
            transition: {duration: 0.5}
          }

          }
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          {item}
        </Button>
      ))}
      // Page entrance animation
      <Button
        variant="primary"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        Welcome!
      </Button>
    </div>
  );
}

export default App
```
Loading States

```
<Button loading>Loading...</Button>
<Button loading loadingText="Processing payment...">
  Submit Payment
</Button>
<Button loading icon={DownloadIcon}>
  Downloading...
</Button>

```

Circle Button

```
 <Button icon={<TrashIcon/>} variant="danger" circleSize="md" size='circle'></Button>

 ```

Custom Animations
```
# Staggered animation in list
{items.map((item, index) => (
  <Button
    key={item.id}
    variant="secondary"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.3, delay: index * 0.1 }}
  >
    {item.name}
  </Button>
))}

// Page entrance animation
<Button
  variant="primary"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ type: "spring", stiffness: 200 }}
>
  Welcome!
</Button>

```

Interactive Examples
```
// Bouncy button with custom physics
<Button
  variant="success"
  whileHover={{ 
    scale: 1.1,
    y: -5,
    transition: { type: "spring", stiffness: 400, damping: 10 }
  }}
  whileTap={{ scale: 0.9 }}
>
  Bouncy Button
</Button>

// Pulsing attention grabber
<Button
  variant="warning"
  animate={{ 
    scale: [1, 1.05, 1],
  }}
  transition={{ 
    duration: 2,
    repeat: Infinity,
    repeatType: "reverse" 
  }}
>
  Important Action
</Button>

```

🛠 Development
Running Storybook
We provide comprehensive Storybook documentation:
```
# Install Storybook (if not already installed)
npx storybook@latest init

# Run Storybook
npm run storybook

```
Copy the Button.stories.tsx and place in stories folder.
Visit http://localhost:6006 to see all button variants, animations, and interactive examples.

🧪 Testing
Installation
```
npm i -D vitest 
npm i -D @testing-library/react
npm i -D @testing-library/jest-dom 
npm i -D @testing-library/dom
npm i -D jsdom 
npm i -D @types/jest
npm i -D @testing-library/user-event  ''' handle event listener''' 

```
create vitest.config.ts in root:
```
import { defineConfig } from "vitest/config";
    import react from "@vitejs/plugin-react";

    export default defineConfig({
      plugins: [react()],
      test: {
        environment: "jsdom",
        globals: true,
        setupFiles: "src/tests/setup.ts",
      },
    });

```

create tests folder and inside it create setup.ts and add:
```
  import "@testing-library/jest-dom";
  import "@testing-library/react";

```
Then copy the Button.test.tsx and paste inside tests folder.
in package.json:
```
  add script in package.json: "test:ui": "vitest --ui"

```
run the test
```
# Run tests
npm run test:ui

# Run tests with coverage
npm test -- --coverage

```
🎨 Customization
Adding Custom Variants
Extend the button styles by modifying the buttonStyles configuration:
```
const buttonStyles = cva(/* ... */, {
  variants: {
    variant: {
      // Add your custom variants here
      custom: "bg-purple-600 text-white hover:bg-purple-700",
    },
  },
});

```
Theming with Tailwind
Override styles using the className prop:
```
<Button
  variant="primary"
  className="bg-gradient-to-r from-purple-500 to-pink-500"
>
  Gradient Button
</Button>

```
🙏 Acknowledgments
  + Framer Motion for amazing animations
  + Lucide for beautiful icons
  + Tailwind CSS for utility-first CSS
  + Class Variance Authority for variant management



<div align="center">
Made with ❤️ for the React community

⭐ Star this repo if you found it helpful!

</div>



