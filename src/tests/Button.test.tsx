import { render, screen } from "@testing-library/react";
import { FaHome } from "react-icons/fa";
import Button from "../_components/Button";
describe('Button component' , () => {
 it('default style', () => {
  render(<Button>Click me</Button>)
  const button = screen.getByRole("button")
  expect(button).toHaveTextContent("Click me")
  // check the variant
  expect(button).toHaveClass("bg-blue-600 text-white")
  // check the size
  expect(button).toHaveClass("px-8 py-2 text-base");
  // check the width
  expect(button).toHaveClass("w-auto");
  // check the round
  expect(button).toHaveClass("rounded-md");
  // check the shadow
  expect(button).toHaveClass("shadow-sm");
  // disabled
  expect(button).not.toBeDisabled()

 })

 it ('Loading icon without text', () => {
  render(<Button loading={true}> Click me</Button>)
  const button = screen.getByRole("button")

  expect(button).toBeDisabled()
  expect(button).not.toHaveTextContent('Click me')
  const loader = screen.getByTestId("loading-spinner");
  expect(loader).toBeInTheDocument()


 })
 it ('Loading icon with text', () => {
  render(<Button loading={true} loadingText="Loading ..."> Click me</Button>)
  const button = screen.getByRole("button")

  expect(button).toBeDisabled()
  expect(button).not.toHaveTextContent('Click me')
  expect(button).toHaveTextContent("Loading ...");
  const loader = screen.getByTestId("loading-spinner");
  expect(loader).toBeInTheDocument();


 })

 it ('Change the variant' , () => {
   render(
     <Button variant="danger">
       {" "}
       Click me
     </Button>
   );
   const button = screen.getByRole("button");
   expect(button).toHaveClass("bg-red-600 text-white");
 })
 it ('Change the size' , () => {
   render(
     <Button size="lg">
       {" "}
       Click me
     </Button>
   );
   const button = screen.getByRole("button");
   expect(button).toHaveClass("px-16 py-2 text-lg");
 })
 it ('Change the width' , () => {
   render(
     <Button width="full">
       {" "}
       Click me
     </Button>
   );
   const button = screen.getByRole("button");
   expect(button).toHaveClass("w-full");
 })
 it ('Add new style to button' , () => {
   render(
     <Button className="bg-black text-white">
       {" "}
       Click me
     </Button>
   );
   const button = screen.getByRole("button");
   expect(button).toHaveClass("bg-black text-white");
 })
 it("Change the rounded", () => {
   render(<Button rounded="lg"> Click me</Button>);
   const button = screen.getByRole("button");
   expect(button).toHaveClass("rounded-lg");
 });
 it("disabled button", () => {
   render(<Button disabled={true}> Click me</Button>);
   const button = screen.getByRole("button");
   expect(button).toHaveClass("bg-gray-300 cursor-not-allowed hover:bg-gray-300");
 });

 it("Change the shadow", () => {
   render(<Button shadow="lg"> Click me</Button>);
   const button = screen.getByRole("button");
   expect(button).toHaveClass("shadow-lg");
 });
  it("Include icon and text", () => {
    render(<Button icon={<FaHome />}> Home</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveTextContent(/home/i);
    const icon = screen.getByTestId("icon")
    expect(icon).toBeInTheDocument()
  });
  it("Button circle with icon", () => {
    render(<Button circleSize="lg" icon={<FaHome />}></Button>);
    const button = screen.getByRole("button");
    const icon = screen.getByTestId("icon")
    expect(icon).toBeInTheDocument()
    expect(button).not.toHaveTextContent("Home")
    expect(button).toHaveClass("w-12 h-12 rounded-full")
  });

})