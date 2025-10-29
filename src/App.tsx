import React from 'react';
import CheckBox from './_components/Checkbox';
import './App.css'
// import { FaHome } from 'react-icons/fa';

function App() {
  const [userValues, setUserValues] = React.useState<string[]>([]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    setUserValues((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value)
    );
  };
  const handleSingleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    if (checked) {
      console.log(`Checkbox with value "${value}" is checked.`);
    } else {
      console.log(`Checkbox with value "${value}" is unchecked.`);
    }
  }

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
      <CheckBox label="Accept Terms" variant="neutral" value="accept-terms" onChange={handleSingleChange} required/>

      
    </div>
  );
}

export default App
