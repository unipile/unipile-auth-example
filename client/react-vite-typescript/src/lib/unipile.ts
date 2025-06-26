import type {
  SolveCheckpointBody,
  SolveCheckpointResponseSuccess,
  StartAuthIntentBody,
  StartAuthIntentResponseSuccess,
} from "unipile";

export async function startAuthIntent(body: StartAuthIntentBody) {
  const response = await fetch("http://localhost:4000/auth-intent", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  const data = await response.json();

  return data as StartAuthIntentResponseSuccess;
}

export async function solveCheckpoint(body: SolveCheckpointBody) {
  const response = await fetch("http://localhost:4000/solve-checkpoint", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  const data = await response.json();

  return data as SolveCheckpointResponseSuccess;
}
