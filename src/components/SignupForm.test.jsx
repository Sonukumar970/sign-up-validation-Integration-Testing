import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import SignupForm from "./SignupForm";

test("shows validation error and calls onSignup on valid submit", async () => {
  const onSignup = vi.fn();

  render(<SignupForm onSignup={onSignup} />);

  const submitButton = screen.getByRole("button", {
    name: /signup/i,
  });

  // Empty submit
  await userEvent.click(submitButton);

  expect(screen.getByRole("alert")).toHaveTextContent(
    "All fields are required."
  );

  expect(onSignup).not.toHaveBeenCalled();

  // Fill form
  await userEvent.type(
    screen.getByPlaceholderText(/name/i),
    "Sonu Kumar"
  );

  await userEvent.type(
    screen.getByPlaceholderText(/email/i),
    "sonu@gmail.com"
  );

  await userEvent.type(
    screen.getByPlaceholderText(/password/i),
    "password123"
  );

  // Submit again
  await userEvent.click(submitButton);

  expect(screen.queryByRole("alert")).toBeNull();

  expect(onSignup).toHaveBeenCalledWith({
    name: "Sonu Kumar",
    email: "sonu@gmail.com",
    password: "password123",
  });
});