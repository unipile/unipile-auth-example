import type { SolveCheckpointResponseSuccess } from "unipile";
import { solveCheckpoint } from "../../lib/unipile";

export function CodeInputCheckpoint({
  title,
  placeholder,
  intent_id,
  onSuccess,
}: {
  title: string;
  placeholder: string;
  intent_id: string;
  onSuccess: (data: SolveCheckpointResponseSuccess) => void;
}) {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const code = formData.get("code") as string;

    const data = await solveCheckpoint({
      intent_id,
      code,
    });

    onSuccess(data);
  };

  return (
    <div>
      <h1>{title}</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder={placeholder} name="code" />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
