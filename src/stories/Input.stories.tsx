import type { Meta, StoryObj } from "@storybook/react";
import  Input from "../_components/Input";
import { LockIcon, MailIcon } from "lucide-react";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  parameters: {
    layout: "fullScreen",
    docs: {
      description: {
        component:
          "A highly customizable button component with Framer Motion animations, multiple variants, and states.",
      },
    },
  },

  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "success", "error", "warning"],
    },
    type: {
      control: { type: "select" },
      options: ["text", "password", "email", "number", "tel", "url", "search"],
    },
    animationPreset: {
      control: { type: "select" },
      options: ["subtle", "lift", "glow", "shake"],
    },
  },
} ;
export default meta;
type Story = StoryObj<typeof meta>;

// Basic Examples
export const Default: Story = {
  args: {
    placeholder: 'Enter your text...',
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// With label
export const WithLabel: Story = {
  args: {
    label: "Email address",
    placeholder: "you@example.com",
    type: "email",
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// With variant and specific width
export const VariantAndWidth: Story = {
  args: {
   variant: "success",
   width: "fit",
   placeholder: "Success variant with fit width",
   size: 50,
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// With icon
export const WithIcon: Story = {
  args: {
    label: "Email address",
    placeholder: "you@example.com",
    type: "email",
    icon: <MailIcon size={15} />,
    iconPosition: "right",
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// With character count
export const WithCharacterCount: Story = {
  args: {
    label: "Email address",
    placeholder: "you@example.com",
    type: "email",
    maxLength: 30,
    showCharacterCount: true,
    
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// Password input
export const PasswordInput: Story = {
  args: {
    label: "Password",
    placeholder: "Password",
    type: "password",
    icon: <LockIcon size={15}/>,
    iconPosition: "left"
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// Animation Presets
export const SubtleAnimation: Story = {
  args: {
    label: 'Subtle Animation',
    animationPreset: 'glow',
    placeholder: 'Focus me...',
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// Disabled & Readonly
export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    disabled: true,
    placeholder: 'Cannot edit this field',
    value: 'Disabled value',
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// Read only
export const ReadOnly: Story = {
  args: {
    label: "Read Only",
    readOnly: true,
    value: "This value cannot be changed",
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// required filed
export const RequiredField: Story = {
  args: {
     label:"Email address",
        placeholder:"you@example.com",
        type:"email",
        labelClassName:"text-green-200",
        required:true
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// validate field
export const ValidateField: Story = {
  args: {
     label:"Name",
        placeholder:"Name",
        type: "text",
        required: true,
        name: "name",
        patternTest: /^[a-zA-Z0-9\s]{8,}$/,
        errorMessageText: "Name is invalid. The name length must be at least 8 characters and only contain letters, numbers, spaces",
        successMessageText: "Name looks good",
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};

// custom placeholder
export const CustomPlaceholder: Story = {
  args: {
       label: "Name",
       customPlaceholder: "Name",
       type: "text",
       required: true,
       icon: <MailIcon size={15} />,
       iconPosition: "left",
  },
  render: (args) => (
    <div className="p-4">
      <Input {...args} />
    </div>
  ),
};




// Interactive Demo
export const InteractiveDemo: Story = {
  render: () => (
    <div className="space-y-6 p-6 max-w-md mx-auto">
      <Input
        label="Full name"
        // icon={<User />}
        placeholder="John Doe"
        iconPosition="left"
        animationPreset="lift"
      />

      <Input
        label="Email address"
        type="email"
        icon={<MailIcon size={15}/>}
        iconPosition="left"
        placeholder="john@example.com"
        variant="success"
        patternTest={/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/}
        errorMessageText="Email is invalid. Please enter a valid email address."
        successMessageText="Email looks good"
        animationPreset="glow"
      />

      <Input
        label="Password"
        type="password"
        icon={<LockIcon size={15}/>}
        iconPosition="left"
        showPasswordToggle={true}
        placeholder="Enter your password"
        animationPreset="subtle"
      />

      <Input
        label="Bio"
        placeholder="Tell us about yourself..."
        maxLength={150}
        showCharacterCount
      />
    </div>
  ),
};

