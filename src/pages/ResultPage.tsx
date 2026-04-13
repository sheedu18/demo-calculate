import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type ResultState = {
  first: number;
  second: number;
  sum: number;
};

function isValidResultState(state: unknown): state is ResultState {
  if (typeof state !== "object" || state === null) {
    return false;
  }

  const candidate = state as Partial<ResultState>;
  return (
    typeof candidate.first === "number" &&
    typeof candidate.second === "number" &&
    typeof candidate.sum === "number"
  );
}

export default function ResultPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  useEffect(() => {
    if (!isValidResultState(state)) {
      navigate("/", { replace: true, state: { error: "Missing calculation data." } });
    }
  }, [navigate, state]);

  if (!isValidResultState(state)) {
    return null;
  }

  return (
    <main className="page-shell">
      <section className="card">
        <h1>Result</h1>
        <p className="result-line">
          {state.first} + {state.second} = <strong>{state.sum}</strong>
        </p>
        <button type="button" onClick={() => navigate("/")}>
          Try again
        </button>
      </section>
    </main>
  );
}
