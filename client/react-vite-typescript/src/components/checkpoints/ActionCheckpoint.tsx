import { useEffect, useRef } from "react";
import type { SolveCheckpointResponseSuccess } from "unipile";
import { solveCheckpoint } from "../../lib/unipile";

export function ActionCheckpoint({
  title,
  intent_id,
  onSuccess,
}: {
  title: string;
  intent_id: string;
  onSuccess: (data: SolveCheckpointResponseSuccess) => void;
}) {
  const waiting = useRef(false);

  useEffect(() => {
    if (waiting.current) return;
    waiting.current = true;

    solveCheckpoint({
      intent_id,
      code: "",
    }).then(onSuccess);
  }, []);

  return (
    <div>
      <h1>{title}</h1>
      <p>Waiting for action...</p>
    </div>
  );
}
