import type { StartAuthIntentResponseSuccess } from "unipile";
import { CredentialsFlowContainer } from "./containers/CredentialsFlowContainer";
import { useState } from "react";
import { startAuthIntent } from "../lib/unipile";

export function LinkedInLogin({
  onSuccess,
}: {
  onSuccess: (data: StartAuthIntentResponseSuccess) => void;
}) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    setStatus("loading");

    try {
      const data = await startAuthIntent({
        provider: "linkedin",
        credentials: {
          username,
          password,
        },
      });

      setStatus("success");
      onSuccess(data);
    } catch (e) {
      console.error(e);
      setStatus("error");
    }
  };

  return (
    <div>
      <h1>Login to LinkedIn</h1>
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

export function LinkedIn() {
  return (
    <CredentialsFlowContainer>
      {(handleSuccess) => <LinkedInLogin onSuccess={handleSuccess} />}
    </CredentialsFlowContainer>
  );
}
