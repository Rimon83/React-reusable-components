☑️ Modern Animated Checkbox Component

A highly customizable, accessible, and animated checkbox component built with React, TypeScript, Tailwind CSS, and Framer Motion. Features multiple variants, indeterminate states, and beautiful animations.

✨ Features

🎨 5 Visual Variants - Primary, success, danger, warning, neutral
📏 3 Size Options - SM, MD, LG
⚡ Indeterminate State - Perfect for "Select All" functionality
🎭 Animation Presets - Scale, glow, bounce with Framer Motion
💫 Ripple Effects - Material-design inspired click feedback
✅ Custom Icons - Override check and indeterminate icons
🛡 Validation States - Error handling with messages
♿ Accessible - Full ARIA support and keyboard navigation
📱 Responsive - Works perfectly on all devices

📦 Installation
Prerequisites
```
# Required dependencies
npm install react react-dom
npm install tailwindcss class-variance-authority tailwind-merge
npm install framer-motion lucide-react

```
Add to Your Project

Copy the Checkbox.tsx file into your components directory
Ensure Tailwind CSS is properly configured in your project

🚀 Quick Start
Multiple values 
```
 const [userValues, setUserValues] = React.useState<string[]>([]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    setUserValues((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value)
    );
  };

  // define the available job options so "Check all" can reference them
  const jobSchedule = [
    { label: "Full-time", value: "full-time", variant: "success", selected: false },
    { label: "Part-time", value: "part-time", variant: "warning", selected: false },
    { label: "Freelance", value: "freelance", variant: "danger", selected: false },
    { label: "Internship", value: "internship", variant: "primary", selected: false },
    { label: "Temporary", value: "temporary", variant: "neutral", selected: false },
  ];

  console.log("Selected values:", userValues);
  
  return (
    <div className="flex flex-col gap-3 p-6 space-y-4">
      {/* handle checked all values */}
      <CheckBox label="Check all" onChange={(e) => {
        const { checked } = e.target;
        setUserValues(checked ? jobSchedule.map(job => job.value) : []);
        jobSchedule.forEach(job => job.selected = checked);
      }} />
      {/* render job options */}
      {jobSchedule.map((job) => (
        <CheckBox
          key={job.value}
          label={job.label}
          value={job.value}
          variant={job.variant as any}
          onChange={handleChange}
          checked={userValues.includes(job.value)}
        />
      ))} 
    </div>
  )

```

Single Value
```
  const handleSingleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    if (checked) {
      console.log(`Checkbox with value "${value}" is checked.`);
    } else {
      console.log(`Checkbox with value "${value}" is unchecked.`);
    }
  }
  return (
    <div className="flex flex-col gap-3 p-6 space-y-4">
      <CheckBox label="Accept Terms" variant="neutral" value="accept-terms" onChange={handleSingleChange} required/>
    </div>
  );

```

📖 API Reference

| Prop                   | Type                                                     | Default     | Description                   |
| ---------------------- | -------------------------------------------------------- | ----------- | ----------------------------- |
| **variant**            | `primary` ｜ `success` ｜ `danger` ｜ `warning` ｜ `neutral` | `primary`   | Visual style variant          |
| **boxSize**            | `sm` ｜ `md` ｜ `lg`                                       | `md`        | Checkbox size                 |
| **checked**            | `boolean`                                                | `false`     | Checked state                 |
| **disabled**           | `boolean`                                                | `false`     | Disabled state                |
| **label**              | `string`                                                 | `-`         | Checkbox label text           |
| **required**           | `boolean`                                                | `false`     | Required field marker         |
| **checkedIcon**        | `React.ReactNode`                                        | `<Check />` | Custom icon for checked state |
| **containerClassName** | `string`                                                 | `-`         | Additional container classes  |
| **labelClassName**     | `string`                                                 | `-`         | Additional label classes      |
| **animationPreset**    | `scale` ｜ `glow` ｜ `lift`                                | `scale`     | Built-in animation preset     |
| **initial**            | `MotionProps`                                            | `-`         | Initial animation state       |
| **animate**            | `MotionProps`                                            | `-`         | Animate state                 |
| **whileHover**         | `MotionProps`                                            | `-`         | While hovered animation       |
| **whileTap**           | `MotionProps`                                            | `-`         | While tapped animation        |
| **whileFocus**         | `MotionProps`                                            | `-`         | While focused animation       |
| **transition**         | `MotionProps`                                            | `-`         | Animation transition          |
| **onChange**           | `(checked: boolean, event: ChangeEvent) => void`         | `-`         | Change handler with value     |
| **onFocus**            | `(event: FocusEvent) => void`                            | `-`         | Focus handler                 |
| **onBlur**             | `(event: FocusEvent) => void`                            | `-`         | Blur handler                  |

🎭 Animation Presets

Glow
```
<Checkbox 
  label="Glow Animation" 
  animationPreset="glow"
/>

```
Adds a glow effect when focused

💡 Usage Examples

Basic Usage
```
<Checkbox label="I agree to the terms" />
<Checkbox label="Subscribe to newsletter" checked />
<Checkbox label="Disabled option" disabled />

```

Custom Icons

```
import { Check, Minus, Star, Heart } from 'lucide-react';

<Checkbox
  label="Favorite item"
  checkedIcon={<Star size={14} className="text-yellow-500 fill-current" />}
/>

<Checkbox
  label="Love this feature"
  checkedIcon={<Heart size={14} className="text-red-500 fill-current" />}
  indeterminateIcon={<Minus size={14} className="text-blue-500" />}
/>

<Checkbox
  label="Custom check"
  checkedIcon={<Check size={16} className="text-green-600" />}
  variant="neutral"
/>

```
Different Sizes

```
<Checkbox label="Small checkbox" boxSize="sm" />
<Checkbox label="Medium checkbox" boxSize="md" checked />
<Checkbox label="Large checkbox" boxSize="lg" />

```
Custom Styling

```
<Checkbox
  label="Custom styled checkbox"
  containerClassName="bg-gray-50 p-4 rounded-lg border"
  labelClassName="font-bold text-purple-600"
  inputClassName="border-2 border-purple-300"
/>

```

Advanced Animation Control

```
<Checkbox
  label="Custom animations"
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5, delay: 0.2 }}
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  checkedIcon={
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      <Check size={14} className="text-white" />
    </motion.div>
  }
/>

```

🎨 Custom Variants
Adding Custom Colors
Extend the variant colors in the component:

```
const variantColors = {
  // ... existing variants
  purple: {
    bg: "bg-purple-600",
    border: "border-purple-600",
    ring: "ring-purple-500",
    glow: "rgba(168, 85, 247, 0.3)",
  },
};

```
🤝 Contributing
We welcome contributions! Please:
Fork the repository
Create your feature branch (git checkout -b feature/amazing-feature)
Commit your changes (git commit -m 'Add some amazing feature')
Push to the branch (git push origin feature/amazing-feature)
Open a Pull Request

<div align="center">
Built with ❤️ for the React community

⭐ Star this repo if you found it helpful!

</div>