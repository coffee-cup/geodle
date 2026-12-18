import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GuessInput } from "@/components/GuessInput";

describe("GuessInput", () => {
  it("shows placeholder when enabled", () => {
    render(<GuessInput onSubmit={vi.fn()} disabled={false} />);
    expect(screen.getByPlaceholderText("Type a country name")).toBeInTheDocument();
  });

  it("shows disabled placeholder when game over", () => {
    render(<GuessInput onSubmit={vi.fn()} disabled={true} />);
    const input = screen.getByPlaceholderText("Game over");
    expect(input).toBeDisabled();
  });

  describe("typing elsewhere on the page", () => {
    function setup(disabled = false) {
      render(
        <>
          <button>Lives</button>
          <textarea aria-label="notes" />
          <GuessInput onSubmit={vi.fn()} disabled={disabled} />
        </>,
      );
      return {
        input: screen.getByRole("combobox") as HTMLInputElement,
        button: screen.getByRole("button", { name: "Lives" }),
        textarea: screen.getByLabelText("notes"),
      };
    }

    it("moves focus and the typed character into the input", () => {
      const { input, button } = setup();
      button.focus();

      fireEvent.keyDown(button, { key: "g" });

      expect(input).toHaveFocus();
      expect(input.value).toBe("g");
      expect(screen.getByRole("listbox")).toBeInTheDocument();
    });

    it("does not double up keys typed into the input itself", () => {
      const { input } = setup();
      input.focus();

      fireEvent.keyDown(input, { key: "g" });

      expect(input.value).toBe("");
    });

    it("ignores shortcuts and spaces", () => {
      const { input, button } = setup();
      button.focus();

      fireEvent.keyDown(button, { key: "c", metaKey: true });
      fireEvent.keyDown(button, { key: "r", ctrlKey: true });
      fireEvent.keyDown(button, { key: " " });
      fireEvent.keyDown(button, { key: "Tab" });

      expect(button).toHaveFocus();
      expect(input.value).toBe("");
    });

    it("leaves other text fields alone", () => {
      const { input, textarea } = setup();
      textarea.focus();

      fireEvent.keyDown(textarea, { key: "g" });

      expect(textarea).toHaveFocus();
      expect(input.value).toBe("");
    });

    it("does nothing when the game is over", () => {
      const { input, button } = setup(true);
      button.focus();

      fireEvent.keyDown(button, { key: "g" });

      expect(button).toHaveFocus();
      expect(input.value).toBe("");
    });
  });
});
