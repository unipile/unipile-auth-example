import type {
  StartAuthIntentData,
  SolveCheckpointData,
  StartAuthIntentResponse,
  SolveCheckpointResponse,
} from "@unipile/sdk";

export type Checkpoint =
  | { type: "2FA"; platform: "SMS" | "APP" | "WHATSAPP" }
  | { type: "OTP"; channel?: "EMAIL" | "SMS" | "WHATSAPP" }
  | { type: "PHONE_REGISTER" }
  | { type: "CAPTCHA"; data: string | null; public_key: string | null }
  | { type: "IN_APP_VALIDATION" }
  | {
      type: "OTP_OR_IN_APP_VALIDATION";
      channel?: "EMAIL" | "SMS" | "WHATSAPP";
    }
  | {
      type: "CONTRACT_SELECTION";
      contracts: Array<{ id: string; name: string }>;
    }
  | {
      type: "CHALLENGE_SELECTION";
      challenges: Array<{
        id: "EMAIL" | "SMS" | "WHATSAPP";
        label: string;
        description?: string;
      }>;
    }
  | { type: "LOADING" };

export type AuthenticationCheckpoint = {
  object: "AuthenticationCheckpoint";
  checkpoint: Checkpoint;
  intent_id: string;
};

type SdkAuthenticationResponse =
  | StartAuthIntentResponse
  | SolveCheckpointResponse;

export type AuthenticationResponse =
  | Exclude<SdkAuthenticationResponse, { object: "AuthenticationCheckpoint" }>
  | AuthenticationCheckpoint;

export async function startAuthIntent(body: StartAuthIntentData["body"]) {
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

  return data as StartAuthIntentResponse;
}

export async function solveCheckpoint(
  body: SolveCheckpointData["body"],
  signal?: AbortSignal,
): Promise<AuthenticationResponse> {
  const response = await fetch("http://localhost:4000/solve-checkpoint", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  const data = await response.json();

  return data as AuthenticationResponse;
}

export async function requestCheckpoint(
  body: {
    intent_id: string;
    challenge?: "EMAIL" | "SMS" | "WHATSAPP";
  },
): Promise<AuthenticationResponse> {
  const response = await fetch("http://localhost:4000/request-checkpoint", {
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

  return data as AuthenticationResponse;
}
