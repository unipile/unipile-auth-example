import type { AuthenticationResponse } from "../../lib/unipile";
import { requestCheckpoint, solveCheckpoint } from "../../lib/unipile";

type Option = {
  id: string;
  label: string;
  description?: string;
};

function isChallenge(
  value: string,
): value is "EMAIL" | "SMS" | "WHATSAPP" {
  return value === "EMAIL" || value === "SMS" || value === "WHATSAPP";
}

export function SelectionCheckpoint({
  title,
  name,
  options,
  intent_id,
  action,
  onSuccess,
}: {
  title: string;
  name: "challenge" | "contract";
  options: Option[];
  intent_id: string;
  action: "request" | "solve";
  onSuccess: (data: AuthenticationResponse) => void;
}) {
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const selection = formData.get(name);

    if (typeof selection !== "string") return;

    let response: AuthenticationResponse;
    if (action === "request") {
      if (!isChallenge(selection)) return;
      response = await requestCheckpoint({ intent_id, challenge: selection });
    } else {
      response = await solveCheckpoint({ intent_id, code: selection });
    }

    onSuccess(response);
  };

  return (
    <div>
      <h1>{title}</h1>
      <form onSubmit={handleSubmit}>
        {options.map((option, index) => (
          <label key={option.id}>
            <input
              type="radio"
              name={name}
              value={option.id}
              defaultChecked={index === 0}
            />
            {option.label}
            {option.description && <span> — {option.description}</span>}
          </label>
        ))}
        <button type="submit">Continue</button>
      </form>
    </div>
  );
}
