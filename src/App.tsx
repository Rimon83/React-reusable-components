import { DownloadIcon, MailIcon, StarIcon, TrashIcon } from 'lucide-react';
import './App.css'
import Input from './_components/Input';
import { useState } from 'react';
// import { FaHome } from 'react-icons/fa';

function App() {
  const [data, setData] = useState({name: '', email: ''});
  const [singleData, setSingleData] = useState(""); 
  const [isValid, setIsValid] = useState<{[key: string]: boolean}>({name: false, email: false});
 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData(prevData => ({
      ...prevData,
      [name]: value
    }));
  }

  const handleSingleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSingleData(e.target.value);
  } 
  // console.log("Single data:", singleData);

const allTrue = Object.values(isValid).every((value) => value === true);

  // search
  const handleDebouncedChange = (value: string) => {
    console.log("Parent sees debounced value:", value);
  };
  return (
    <div className="flex flex-col gap-3 p-6 space-y-4">
      
      <Input variant="success" disabled />
      <Input animationPreset="subtle" placeholder="Subtle" />
      <Input animationPreset="lift" placeholder="Lift" />
      <Input animationPreset="glow" placeholder="Grow" />
      <Input
        label="Email address"
        placeholder="you@example.com"
        type="email"
        required
      />
      <Input
        label="Email address"
        placeholder="you@example.com"
        type="email"
        required
        labelClassName="text-green-200"
      />
      <Input
        label="Name"
        placeholder="First Name"
        type="text"
        required
        value={data.name}
        name="name"
        onChange={handleChange}
      />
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

      <Input
        label="Email"
        placeholder="Email"
        type="text"
        required
        name="email"
        icon={<MailIcon size={15} />}
        iconPosition="right"
      />
      <Input
        label="Password"
        placeholder="Password"
        type="password"
        required
        name="password"
      />

      {/* Validate input */}
      <Input
        label="Name"
        placeholder="Name"
        type="text"
        required
        name="name"
        patternTest={/^[a-zA-Z0-9\s]{8,}$/}
        errorMessageText="Name is invalid. The name length must be at least 8 characters and only contain letters, numbers, spaces"
        successMessageText="Name looks good"
        onValidation={setIsValid}
      />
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

      {/* Custom placeholder */}
      <Input
        label="Name"
        customPlaceholder="Name"
        type="text"
        required
        icon={<MailIcon size={15} />}
        iconPosition="left"
      />

      {/* debounce input: */}
      <Input
        variant="success"
        size={50}
        width="fit"
        value={singleData}
        onChange={handleSingleChange}
        onDebouncedChange={handleDebouncedChange}
        debounceMs={500}
      />

    

    </div>
  );
}

export default App
