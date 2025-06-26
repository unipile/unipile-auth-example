import type { StartAuthIntentResponseSuccess } from "unipile";
import { CredentialsFlowContainer } from "./containers/CredentialsFlowContainer";
import { useState } from "react";
import { startAuthIntent } from "../lib/unipile";

export function ImapLogin({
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
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    setStatus("loading");

    try {
      const data = await startAuthIntent({
        provider: "imap",
        credentials: {
          user: email,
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
      <h1>Login to IMAP</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Email" name="email" />
        <input type="password" placeholder="Password" name="password" />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Loading..." : "Login"}
        </button>
      </form>
      {status === "error" && <p>Error</p>}
    </div>
  );
}

export function Imap() {
  return (
    <CredentialsFlowContainer>
      {(handleSuccess) => <ImapLogin onSuccess={handleSuccess} />}
    </CredentialsFlowContainer>
  );
}
