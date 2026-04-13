import { FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { computeSum, parseNumber } from "../utils/math";

type Errors = {
  first?: string;
  second?: string;
};

export default function InputPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const helperMessage =
    typeof (location.state as { error?: unknown } | null)?.error === "string"
      ? (location.state as { error: string }).error
      : "";

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const firstParsed = parseNumber(first);
    const secondParsed = parseNumber(second);
    const nextErrors: Errors = {};

    if (firstParsed === null) {
      nextErrors.first = "Please enter a valid number.";
    }
    if (secondParsed === null) {
      nextErrors.second = "Please enter a valid number.";
    }

    setErrors(nextErrors);

    if (firstParsed === null || secondParsed === null) {
      return;
    }

    navigate("/result", {
      state: {
        first: firstParsed,
        second: secondParsed,
        sum: computeSum(firstParsed, secondParsed)
      }
    });
  };

  return (
    <main className="page-shell">
      <section className="card">
        <h1>Sum Calculator</h1>
        <p>Enter two numbers to see the result on the next screen.</p>
        {helperMessage ? <p className="error">{helperMessage}</p> : null}

        <form onSubmit={submit} noValidate>
          <label htmlFor="first-number">First number</label>
          <input
            id="first-number"
            name="first-number"
            type="text"
            inputMode="decimal"
            placeholder="e.g. 12.5"
            value={first}
            onChange={(event) => setFirst(event.target.value)}
            aria-invalid={Boolean(errors.first)}
          />
          {errors.first ? <p className="error">{errors.first}</p> : null}

          <label htmlFor="second-number">Second number</label>
          <input
            id="second-number"
            name="second-number"
            type="text"
            inputMode="decimal"
            placeholder="e.g. -3"
            value={second}
            onChange={(event) => setSecond(event.target.value)}
            aria-invalid={Boolean(errors.second)}
          />
          {errors.second ? <p className="error">{errors.second}</p> : null}

          <button type="submit">Calculate sum</button>
        </form>
      </section>
    </main>
  );
}
