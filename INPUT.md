🔤 Modern Animated Input Component

A highly customizable, accessible, and animated input component built with React, TypeScript, Tailwind CSS, and Framer Motion. Features real-time validation, debounced search, and beautiful animations.

✨ Features

🎨 Multiple Variants - Primary, success, error, warning states
🎭 Advanced Animations - Built-in presets with Framer Motion
✅ Real-time Validation - Regex pattern testing with visual feedback
⏳ Debounced Input - Perfect for search with configurable delay
🔒 Password Toggle - Show/hide password with eye icons
📊 Character Count - Visual length indicator with warnings
🎯 Floating Labels - Custom placeholder animations
📱 Responsive - Works perfectly on all devices

📦 Installation

Prerequisites
```
# Required dependencies
npm install react react-dom
npm install tailwindcss class-variance-authority tailwind-merge
npm install framer-motion lucide-react lodash.debounce

# TypeScript types
npm install --save-dev @types/lodash.debounce

```

Add to Your Project

Copy the Input.tsx file into your components directory
Ensure Tailwind CSS is properly configured in your project

🚀 Quick Start

```
import Input from './components/Input';
import { Mail, Search } from 'lucide-react';

function App() {
  return (
    <div className="p-6 space-y-4 max-w-md">
      <Input
        label="Email address"
        type="email"
        icon={<Mail size={16} />}
        iconPosition="left"
        placeholder="you@example.com"
        required
      />
      
      <Input
        label="Search"
        type="search"
        icon={<Search size={16} />}
        iconPosition="left"
        placeholder="Search..."
        debounceMs={500}
        onDebouncedChange={(value) => console.log('Search:', value)}
      />
      
      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        patternTest={/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/}
        errorMessageText="Must contain uppercase, lowercase, number, and be 8+ characters"
        successMessageText="Strong password!"
      />
    </div>
  );
}

```

📖 Input Component API Reference
This document provides a complete reference for all available props of the Input component.

⚙️ Core Props

| **Prop**      | **Type**                                                            | **Default** | **Description**                       |
| ------------- | ------------------------------------------------------------------- | ----------- | ------------------------------------- |
| `variant`     | `primary` ｜ `success` ｜ `error` ｜ `warning`                         | `primary`   | Visual style variant.                 |
| `type`        | `text` ｜ `password` ｜ `email` ｜ `number` ｜ `tel` ｜ `url` ｜ `search` | `text`      | Specifies the input type.             |
| `width`       | `auto` ｜ `full` ｜ `fit`                                             | `auto`      | Defines the input width behavior.     |
| `label`       | `string`                                                            | -           | Label text displayed above the input. |
| `placeholder` | `string`                                                            | -           | Placeholder text inside the input.    |
| `required`    | `boolean`                                                           | `false`     | Marks the input as required.          |


✅ Validation & Patterns

| **Prop**             | **Type**          | **Default** | **Description**                               |
| -------------------- | ----------------- | ----------- | --------------------------------------------- |
| `patternTest`        | `RegExp`          | -           | Regex pattern for validation.                 |
| `successMessageText` | `string`          | -           | Message shown when validation passes.         |
| `errorMessageText`   | `string`          | -           | Message shown when validation fails.          |
| `onValidation`       | `(state) => void` | -           | Callback fired when validation state changes. |

🔢 Character & Length

| **Prop**             | **Type**  | **Default** | **Description**                           |
| -------------------- | --------- | ----------- | ----------------------------------------- |
| `showCharacterCount` | `boolean` | `false`     | Displays a live character counter.        |
| `maxLength`          | `number`  | -           | Maximum number of characters allowed.     |
| `customPlaceholder`  | `string`  | -           | Enables an animated floating placeholder. |

🎨 Icons & Visuals

| **Prop**       | **Type**                  | **Default** | **Description**                       |
| -------------- | ------------------------- | ----------- | ------------------------------------- |
| `icon`         | `React.ReactNode`         | -           | Custom icon component.                |
| `iconPosition` | `left` ｜ `right` ｜ `none` | `none`      | Defines icon position.                |
| `helperText`   | `string`                  | -           | Displays helper text below the input. |
| `errorMessage` | `string`                  | -           | Displays error text below the input.  |

🔍 Search & Performance

| **Prop**            | **Type**          | **Default** | **Description**                                   |
| ------------------- | ----------------- | ----------- | ------------------------------------------------- |
| `debounceMs`        | `number`          | `300`       | Delay (ms) before firing debounced change events. |
| `onDebouncedChange` | `(value) => void` | -           | Callback fired after debounce delay.              |

✨ Animation

| **Prop**          | **Type**                   | **Default** | **Description**                          |
| ----------------- | -------------------------- | ----------- | ---------------------------------------- |
| `animationPreset` | `subtle` ｜ `lift` ｜ `glow` | -           | Built-in animation style preset.         |
| `initial`         | `MotionProps`              | -           | Initial animation state (Framer Motion). |
| `animate`         | `MotionProps`              | -           | Target animation state.                  |
| `whileFocus`      | `MotionProps`              | -           | Animation when input is focused.         |
| `whileHover`      | `MotionProps`              | -           | Animation when input is hovered.         |
| `transition`      | `MotionProps`              | -           | Defines the transition animation.        |

🧩 State Management

| **Prop**       | **Type**          | **Default** | **Description**             |
| -------------- | ----------------- | ----------- | --------------------------- |
| `value`        | `string`          | -           | Controlled input value.     |
| `defaultValue` | `string`          | -           | Uncontrolled initial value. |
| `onChange`     | `(event) => void` | -           | Handles value changes.      |
| `disabled`     | `boolean`         | `false`     | Disables user input.        |
| `readOnly`     | `boolean`         | `false`     | Makes the input read-only.  |
| `loading`      | `boolean`         | `false`     | Displays loading state.     |

🎨 Styling

| **Prop**             | **Type** | **Default** | **Description**                                |
| -------------------- | -------- | ----------- | ---------------------------------------------- |
| `containerClassName` | `string` | -           | Adds extra CSS classes to the input container. |
| `labelClassName`     | `string` | -           | Adds extra CSS classes to the label.           |

🎭 Animation Presets

Subtle (Default)
```

<Input 
  label="Subtle Animation" 
  animationPreset="subtle"
  placeholder="Focus for subtle lift..."
/>

```

Lift
```
<Input 
  label="Lift Animation" 
  animationPreset="lift"
  placeholder="Lifts up when focused..."
/>

```

Glow

```
<Input 
  label="Glow Animation" 
  animationPreset="glow"
  placeholder="Glows with variant color..."
/>

```

💡 Usage Examples

Basic Form Inputs
```
<Input label="Full Name" placeholder="Enter your name" required />
<Input label="Email" type="email" placeholder="you@example.com" />
<Input label="Phone" type="tel" placeholder="+1 (555) 123-4567" />

```
With Icons

```
import { Mail, Lock, User, Search } from 'lucide-react';

<Input 
  label="Email" 
  icon={<Mail size={16} />} 
  iconPosition="left"
  type="email"
/>

<Input 
  label="Search" 
  icon={<Search size={16} />} 
  iconPosition="right"
  type="search"
/>

<Input 
  label="Username" 
  icon={<User size={16} />} 
  iconPosition="left"
/>

```

Email with Validation

```
 const [isValid, setIsValid] = useState<{[key: string]: boolean}>({name: false, email: false});
 const allTrue = Object.values(isValid).every((value) => value === true);

<Input
  label="Email"
  placeholder="Email"
  type="email"
  required
  name="email"
  maxLength={30}
  showCharacterCount={true}
  patternTest={/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/}
  errorMessageText="Email is invalid. Please enter a valid email address."
  successMessageText="Email looks good"
  onValidation={setIsValid}
/>

```

Debounced Search

```
 const handleDebouncedChange = (value: string) => {
    console.log("Parent sees debounced value:", value);
  };

Input
  variant="success"
  size={50}
  width="fit"
  value={singleData}
  onChange={handleSingleChange}
  onDebouncedChange={handleDebouncedChange}
  debounceMs={500}
      />

```

Character Count with Limits

```
<Input
   label="Email address"
   placeholder="you@example.com"
   type="email"
   required
   value={data.email}
   name="email"
   maxLength={20}
   showCharacterCount={true}
   onChange={handleChange}
 />

```

Custom Floating Placeholder

```
<Input
   label="Name"
   customPlaceholder="Name"
   type="text"
   required
   icon={<MailIcon size={15} />}
   iconPosition="left"
 />

```

Custom Animations

```
<Input
  label="Custom Animation"
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5 }}
  whileHover={{ scale: 1.02 }}
  whileFocus={{ scale: 1.05 }}
  placeholder="Fully customizable animations..."
/>

```

Theming with Tailwind
Override styles using className props:

```
<Input
  label="Custom Styled"
  containerClassName="bg-gray-50 p-4 rounded-lg"
  labelClassName="text-purple-600 font-bold"
  className="border-2 border-purple-300 focus:border-purple-500"
  placeholder="Fully customizable..."
/>

```

<div align="center">
Built with ❤️ for the React community

⭐ Star this repo if you found it helpful!

</div>


