import { useState } from "react";
import type { StartAuthIntentResponse } from "@unipile/sdk";
import { startAuthIntent } from "../lib/unipile";
import { CredentialsFlowContainer } from "./containers/CredentialsFlowContainer";

function InstagramLogin({
  onSuccess,
}: {
  onSuccess: (data: StartAuthIntentResponse) => void;
}) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

    if (typeof username !== "string" || typeof password !== "string") return;

    setStatus("loading");

    try {
      const response = await startAuthIntent({
        provider: "instagram",
        credentials: { username, password },
      });
      setStatus("success");
      onSuccess(response);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div>
      <h1>Login to Instagram</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" name="username" />
        <input type="password" placeholder="Password" name="password" />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Loading..." : "Login"}
        </button>
      </form>
      {status === "error" && <p>Error</p>}
    </div>
  );
}

export function Instagram() {
  return (
    <CredentialsFlowContainer>
      {(handleSuccess) => <InstagramLogin onSuccess={handleSuccess} />}
    </CredentialsFlowContainer>
  );
}
