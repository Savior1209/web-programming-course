import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ConnectScreen } from "../components/ConnectScreen";
import { isAnswerFilled } from "../domain";

describe("Базовые проверки (логика и подключение)", () => {
  it("считает строку из пробелов пустым ответом", () => {
    const task = { id: "1", kind: "short-text", topic: "t", prompt: "p" } as const;
    const answer = { taskId: "1", kind: "short-text", text: "   " } as const;
    expect(isAnswerFilled(answer, task)).toBe(false);
  });

  it("блокирует кнопку при пустых полях и вызывает onConnect", async () => {
    const handleConnect = vi.fn();
    render(<ConnectScreen onConnect={handleConnect} isLoading={false} error={null} />);
    
    const user = userEvent.setup();
    const button = screen.getByRole("button", { name: /Подключиться/i });
    const codeInput = screen.getByLabelText(/Код доступа/i);

    expect(button).toBeDisabled();
    
    await user.type(codeInput, "DEMO-A6");
    
    expect(button).toBeEnabled();
    
    await user.click(button);
    
    expect(handleConnect).toHaveBeenCalledWith("http://localhost:3001", "DEMO-A6");
  });
});