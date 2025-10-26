import { render, screen } from "@testing-library/react";
import Input from "../_components/Input";

describe('Input component' , () => {
 it('renders with default props', () => {
  render(
    <Input label="Email address" placeholder="you@example.com" type="email" />
  );
  const input = screen.getByPlaceholderText("you@example.com");
  expect(input).toBeInTheDocument();
  const label = screen.getByTestId("input-label");
  expect(label).toHaveTextContent("Email address");
 });

 it('renders with custom label class', () => {
  render(
    <Input
      label="Email address"
      placeholder="you@example.com"
      type="email"
      labelClassName="text-green-200"
    />
  );
  const label = screen.getByTestId("input-label");
  expect(label).toHaveClass("text-green-200");
 }); 
 it('renders as disabled input', () => {
  render(
    <Input
      label="Disabled Input"
      disabled
      placeholder="Cannot edit this field"
      value="Disabled value"
    />
  );
  const input = screen.getByPlaceholderText("Cannot edit this field");
  expect(input).toBeDisabled();
 });

 it('renders as read-only input', () => {
  render(
    <Input
      label="Read Only"
      readOnly
      value="This value cannot be changed"
    />
  );
  const input = screen.getByDisplayValue("This value cannot be changed");
  expect(input).toHaveAttribute("readonly");
 });

//  it('renders required field', () => {
//   render(
//     <Input
//       label="Email address"
//       placeholder="you@example.com"
//       type="email"
//       required={true}
//       value='required field'
//     />
//   );
//   const input = screen.getByDisplayValue("required field");
//   expect(input).toBeRequired();
// });
 it('renders validated field', () => {
  render(
    <Input
      label="Email address"
      placeholder="you@example.com"
      type="email"
      value="validated field"
      patternTest={/^[a-zA-Z0-9\s]{8,}$/}
      successMessageText="Name looks good"
    />
  );
  const successMessage = screen.getByTestId("success-message");
  expect(successMessage).toBeInTheDocument();
});

it("renders invalidate field", () => {
  render(
    <Input
      label="Email address"
      placeholder="you@example.com"
      type="email"
      value="validated field"
      patternTest={/^[a-zA-Z0-9\s]{8,}$/}
      errorMessageText="Name is invalid. The name length must be at least 8 characters and only contain letters, numbers, spaces"

    />
  );
  const errorMessage = screen.getByTestId("error-message");
  expect(errorMessage).toBeInTheDocument();
});
})