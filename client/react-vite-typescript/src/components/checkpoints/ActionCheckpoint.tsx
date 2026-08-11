import { useEffect } from "react";
import type { AuthenticationResponse } from "../../lib/unipile";
import { solveCheckpoint } from "../../lib/unipile";

export function ActionCheckpoint({
  title,
  intent_id,
  onSuccess,
}: {
  title: string;
  intent_id: string;
  onSuccess: (data: AuthenticationResponse) => void;
}) {
  useEffect(() => {
    const controller = new AbortController();

    solveCheckpoint(
      {
        intent_id,
        code: "",
      },
      controller.signal,
    )
      .then(onSuccess)
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, [intent_id, onSuccess]);

  return (
    <div>
      <h1>{title}</h1>
      <p>Waiting for action...</p>
    </div>
  );
}
