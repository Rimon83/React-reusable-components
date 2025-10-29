import type { Meta, StoryObj } from "@storybook/react";
import CheckBox from "../_components/Checkbox";
import { Minus } from "lucide-react";


const meta: Meta<typeof CheckBox> = {
  title: "Components/CheckBox",
  component: CheckBox,
  parameters: {
    layout: "fullScreen",
    docs: {
      description: {
        component:
          "A highly customizable checkbox component with Framer Motion animations, multiple variants, and states.",
      },
    },
  },

  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "success", "error", "warning"],
    },
    boxSize: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
    // animationPreset: {
    //   control: { type: "select" },
    //   options: ["subtle", "lift", "glow", "shake"],
    // },
  },
} ;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Accept terms and conditions",
  },
  render: (args) => (
    <div className="p-4">
      <CheckBox {...args} />
    </div>
  ),
};

// disabled
export const Disabled: Story = {
  args: {
    label: "Accept terms and conditions",
    disabled: true,
    checked: true,
    variant: "neutral",
  },
  render: (args) => (
    <div className="p-4">
      <CheckBox {...args} />
    </div>
  ),
};

// different sizes
export const DifferentSizes: Story = {
 
  render: () => (
    <div className="p-4 flex flex-col gap-4">
      <CheckBox label="Small Checkbox" boxSize="sm" />
      <CheckBox label="Medium Checkbox" boxSize="md" />
      <CheckBox label="Large Checkbox" boxSize="lg" />
    </div>
  ),
};
// different variants
export const DifferentVariants: Story = {
  render: () => (
    <div className="p-4 flex flex-col gap-4">
      <CheckBox label="Primary Checkbox" variant="primary" />
      <CheckBox label="Success Checkbox" variant="success" />
      <CheckBox label="Danger Checkbox" variant="danger" />
      <CheckBox label="Warning Checkbox" variant="warning" />
      <CheckBox label="Neutral Checkbox" variant="neutral" />
    </div>
  ),
};

// with checked is true
export const DefaultCheckedIcon: Story = {
  render: () => (
    <div className="p-4 flex flex-col gap-4">
      <CheckBox label="Primary Checkbox" variant="primary" checked boxSize="sm" inputClassName='cursor-not-allowed' labelClassName='cursor-not-allowed' />
     
    </div>
  ),
};


// custom checked icon
export const CustomCheckedIcons: Story = {
  render: () => (
    <div className="p-4 flex flex-col gap-4">
     
      <CheckBox
        label="Custom checked Icon"
        variant="primary"
        checkedIcon={<Minus size={16} className="text-white" />}
      />
    </div>
  ),
};


// animations
export const WithAnimations: Story = {
  render: () => (
    <div className="p-4 flex flex-col gap-4">
      <CheckBox
        label="Animated Checkbox"
        variant="primary"
        animationPreset="glow"
      />
    </div>
  ),
};

// custom animation props
export const CustomAnimationProps: Story = {
  render: () => (
    <div className="p-4 flex flex-col gap-4">
      <CheckBox
        label="Custom Animation Props"
        variant="primary"
        initial={{ x: 0 }}
        whileHover={{ x: -5, boxShadow: "0 0 8px rgba(0,0,0,0.3)" }}
        whileTap={{ x: 5, boxShadow: "0 0 4px rgba(0,0,0,0.2)" }}
        transition={{ duration: 0.2 }}
      />
    </div>
  ),
};