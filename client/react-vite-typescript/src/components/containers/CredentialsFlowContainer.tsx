import { useState } from "react";
import type {
  SolveCheckpointResponse,
  StartAuthIntentResponse,
  GetAccountResponse,
} from "unipile";
import { CodeInputCheckpoint } from "../checkpoints/CodeInputCheckpoint";
import { CaptchaCheckpoint } from "../checkpoints/CaptchaCheckpoint";
import { ActionCheckpoint } from "../checkpoints/ActionCheckpoint";

type AuthenticationCheckpoint = SolveCheckpointResponse & {
  object: "AuthenticationCheckpoint";
};

export function CredentialsFlowContainer({
  children,
}: {
  children: (
    handleSuccess: (data: StartAuthIntentResponse) => void,
  ) => React.ReactNode;
}) {
  const [checkpoint, setCheckpoint] = useState<AuthenticationCheckpoint>();
  const [account, setAccount] = useState<GetAccountResponse>();

  const handleSuccess = (data: StartAuthIntentResponse) => {
    if (data.object === "AuthenticationCheckpoint") setCheckpoint(data);
    if (data.object === "Account") setAccount(data);
  };

  if (checkpoint) {
    const { type } = checkpoint.checkpoint;

    if (type === "2FA") {
      return (
        <CodeInputCheckpoint
          title={`Two-Factor Authentication (${checkpoint.checkpoint.platform})`}
          placeholder="Code"
          intent_id={checkpoint.intent_id}
          onSuccess={handleSuccess}
        />
      );
    }

    if (type === "OTP") {
      return (
        <CodeInputCheckpoint
          title={`A One-Time Password has been sent to your email`}
          placeholder="Code"
          intent_id={checkpoint.intent_id}
          onSuccess={handleSuccess}
        />
      );
    }

    if (type === "PHONE_REGISTER") {
      return (
        <CodeInputCheckpoint
          title={`Please provide your phone number`}
          placeholder="Phone Number"
          intent_id={checkpoint.intent_id}
          onSuccess={handleSuccess}
        />
      );
    }

    if (type === "CAPTCHA") {
      return (
        <CaptchaCheckpoint
          intent_id={checkpoint.intent_id}
          data={checkpoint.checkpoint.data || ""}
          public_key={checkpoint.checkpoint.public_key || ""}
          onSuccess={handleSuccess}
        />
      );
    }

    if (type === "IN_APP_VALIDATION") {
      return (
        <ActionCheckpoint
          title={`Validate your identity from the provider's app`}
          intent_id={checkpoint.intent_id}
          onSuccess={handleSuccess}
        />
      );
    }
  }

  if (account) {
    return (
      <h1>
        Account {account.name || account.id} is successfully authenticated
      </h1>
    );
  }

  return children(handleSuccess);
}
