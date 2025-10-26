import type { Meta, StoryObj } from "@storybook/react";
import { FaHome } from "react-icons/fa";
// import { HeartIcon, House, StarIcon } from "lucide-react";
import  Button from "../_components/Button";



const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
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
      control: { type: 'select' },
      options: ['primary', 'secondary', 'danger', 'success', 'warning', 'ghost', 'link'],
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl', 'circle'],
    },
    animationPreset: {
      control: { type: 'select' },
      options: ['scale', 'lift', 'glow', 'shake', undefined],
    },
  }
};

export default meta;

type Story = StoryObj<typeof meta>;

// default
export const defaultButton: Story = {
  args: {
    variant: "primary",
    size: "md",
    width: "auto",
    rounded: "md",
    shadow: "md",
    children: "Click Me",
    onClick: () => alert("click me"),
  },
  render: (args) => (
    <div className="flex justify-center items-center p-4 gap-4">
      <Button {...args} />
    </div>
  ),
};

// loading with text
export const LoadingWithText: Story = {
  args: {
    variant: "primary",
    loading: true,
    children: "Click Me",
    loadingText: "Processing ..."
  },
  render: (args) => (
    <div className="flex justify-center items-center p-4 gap-4">
      <Button {...args} />
    </div>
  ),
};

// loading with out text
export const LoadingWithoutText: Story = {
  args: {
    variant: "primary",
    loading: true,
    children: "Click Me",
  },
  render: (args) => (
    <div className="flex justify-center items-center p-4 gap-4">
      <Button {...args} />
    </div>
  ),
};

// disable the button
export const DisabledButton: Story = {
  args: {
    variant: "primary",
    disabled: true,
    children: "Click Me",
  },
  render: (args) => (
    <div className="flex justify-center items-center p-4 gap-4">
      <Button {...args} />
    </div>
  ),
};

// with icon
export const ContainIcon: Story = {
  args: {
    variant: "primary",
    children: "Home",
    icon: <FaHome/>,
    iconPosition: 'right'
  },
  render: (args) => (
    <div className="flex justify-center items-center p-4 gap-4">
      <Button {...args} />
    </div>
  ),
};

// make circle button
export const Circle: Story = {
  args: {
    variant: "primary",
    icon: <FaHome />,
    size: 'circle',
    circleSize: 'lg'
  },
  render: (args) => (
    <div className="flex justify-center items-center p-4 gap-4">
      <Button {...args} />
    </div>
  ),
};

// animation
export const Animation: Story = {
  args: {
    variant: "primary",
    children: "Home",
    animation: "bounce"
  },
  render: (args) => (
    <div className="flex justify-center items-center p-4 gap-4">
      <Button {...args} />
    </div>
  ),
};


// Interactive Examples
export const InteractiveDemo: Story = {
  render: () => (
    <div className="flex flex-col gap-4 items-center p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Hover and click these buttons to see animations:</h3>
      
      <div className="flex gap-3 flex-wrap justify-center">
        <Button variant="primary" animationPreset="scale">
          Scale on Hover
        </Button>
        
        <Button variant="secondary" animationPreset="lift">
          Lift on Hover
        </Button>
        
        <Button variant="success" animationPreset="glow">
          Glow on Hover
        </Button>
        
        <Button variant="warning" animationPreset="shake">
          Shake on Hover
        </Button>
      </div>

      <div className="mt-6 flex gap-3 flex-wrap justify-center">
        <Button 
          variant="danger" 
          whileHover={{ 
            scale: 1.1,
            backgroundColor: "#dc2626",
          }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          Love this!
        </Button>
        
        <Button 
          variant="ghost" 
          initial={{ rotate: 0 }}
          whileHover={{ rotate: 25 }}
          transition={{ duration: 0.5 }}
        >
          Spin Icon
        </Button>
      </div>
    </div>
  ),
};

// Animation Showcase
export const AnimationShowcase: Story = {
  render: () => (
    <div className="space-y-6 p-6 max-w-2xl">
      <div className="grid grid-cols-2 gap-4">
        <Button variant="primary" animationPreset="scale" size="sm">
          Scale
        </Button>
        <Button variant="secondary" animationPreset="lift" size="sm">
          Lift
        </Button>
        <Button variant="success" animationPreset="glow" size="sm">
          Glow
        </Button>
        <Button variant="warning" animationPreset="shake" size="sm">
          Shake
        </Button>
      </div>
      
      <div className="pt-4 border-t">
        <h4 className="font-medium mb-3">Custom Sequence:</h4>
        <Button
          variant="primary"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ 
            scale: 1.05,
            transition: { duration: 0.2 }
          }}
          whileTap={{ scale: 0.95 }}
        >
          Slide In Button
        </Button>
      </div>
    </div>
  ),
};


