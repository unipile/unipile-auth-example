import { useEffect, useRef } from "react";
import type { AuthenticationResponse } from "../../lib/unipile";
import { solveCheckpoint } from "../../lib/unipile";

export function OtpOrInAppValidationCheckpoint({
  intent_id,
  channel,
  onSuccess,
}: {
  intent_id: string;
  channel?: "EMAIL" | "SMS" | "WHATSAPP";
  onSuccess: (data: AuthenticationResponse) => void;
}) {
  const pollingController = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    pollingController.current = controller;

    solveCheckpoint({ intent_id, code: "" }, controller.signal)
      .then(onSuccess)
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, [intent_id, onSuccess]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    pollingController.current?.abort();

    const formData = new FormData(event.currentTarget);
    const code = formData.get("code");
    if (typeof code !== "string") return;

    onSuccess(await solveCheckpoint({ intent_id, code }));
  };

  return (
    <div>
      <h1>Enter the one-time password or approve the sign-in in the app</h1>
      {channel && <p>The code was sent via {channel.toLowerCase()}.</p>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Code" name="code" />
        <button type="submit">Submit</button>
      </form>
      <p>Waiting for in-app approval…</p>
    </div>
  );
}
