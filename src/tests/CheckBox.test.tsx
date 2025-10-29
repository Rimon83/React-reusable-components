import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CheckBox from "../_components/Checkbox";

describe('CheckBox component' , () => {
  it('renders correctly', () => {
    render(<CheckBox label="Test Checkbox" />);
    expect(screen.getByLabelText("Test Checkbox")).toBeInTheDocument();
  });
  it('renders with custom label class', () => {
    render(
      <CheckBox
        label="Custom Label"
        labelClassName="text-blue-500"
      />
    );
    const label = screen.getByText("Custom Label");
    expect(label).toHaveClass("text-blue-500");
  });

  it('renders as disabled checkbox', () => {
    render(
      <CheckBox
        label="Disabled Checkbox"
        disabled
      />
    );
    const checkbox = screen.getByLabelText("Disabled Checkbox") as HTMLInputElement;
    expect(checkbox).toBeDisabled();
  });
  it('renders as checked checkbox', () => {
    render(
      <CheckBox
        label="Checked Checkbox"
        checked
      />
    );
    const checkbox = screen.getByLabelText("Checked Checkbox") as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
  });

  

  //   const handleChange = jest.fn();
  //   const user = userEvent.setup();

  //   render(<CheckBox label="Toggle me" onChange={handleChange} />);
  //   const checkbox = screen.getByLabelText("Toggle me") as HTMLInputElement;

  //   expect(checkbox.checked).toBe(false);

  //   await user.click(checkbox);
  //   expect(handleChange).toHaveBeenCalledTimes(1);
  //   expect(checkbox.checked).toBe(true);

  //   await user.click(checkbox);
  //   expect(handleChange).toHaveBeenCalledTimes(2);
  //   expect(checkbox.checked).toBe(false);
  // });

  // different sizes
  
  
  it('renders different sizes correctly', () => {
    render(<CheckBox label="Small Checkbox" boxSize="sm" />);
    const checkbox = screen.getByTestId("checkbox-box");
    expect(checkbox).toHaveClass("w-4 h-4");
});

// variants
it('renders different variants correctly', () => {
  render(<CheckBox label="Success Checkbox" variant="success" />);
  const checkbox = screen.getByTestId("checkbox-box");
  expect(checkbox).toHaveClass("border-green-300");

});
});

