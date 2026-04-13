import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import InputPage from "./InputPage";
import ResultPage from "./ResultPage";

describe("ResultPage", () => {
  it("redirects to input page when state is missing", async () => {
    render(
      <MemoryRouter initialEntries={["/result"]}>
        <Routes>
          <Route path="/" element={<InputPage />} />
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByText(/missing calculation data/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /calculate sum/i })).toBeInTheDocument();
  });

  it("goes back to input page with try again button", async () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/result",
            state: { first: 2, second: 3, sum: 5 }
          }
        ]}
      >
        <Routes>
          <Route path="/" element={<InputPage />} />
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("2 + 3 =")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(await screen.findByRole("button", { name: /calculate sum/i })).toBeInTheDocument();
  });
});
