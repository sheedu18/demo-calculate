import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import InputPage from "./InputPage";
import ResultPage from "./ResultPage";

describe("InputPage", () => {
  it("shows validation when inputs are empty", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<InputPage />} />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /calculate sum/i }));
    expect(screen.getAllByText(/please enter a valid number/i)).toHaveLength(2);
  });

  it("navigates to result page when input is valid", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<InputPage />} />
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/first number/i), { target: { value: "8" } });
    fireEvent.change(screen.getByLabelText(/second number/i), { target: { value: "4.5" } });
    fireEvent.click(screen.getByRole("button", { name: /calculate sum/i }));

    expect(await screen.findByText("8 + 4.5 =")).toBeInTheDocument();
    expect(screen.getByText("12.5")).toBeInTheDocument();
  });
});
