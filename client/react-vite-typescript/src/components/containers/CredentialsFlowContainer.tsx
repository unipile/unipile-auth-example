import { useCallback, useState } from "react";
import type {
  StartAuthIntentResponse,
  GetAccountResponse,
} from "@unipile/sdk";
import { CodeInputCheckpoint } from "../checkpoints/CodeInputCheckpoint";
import { CaptchaCheckpoint } from "../checkpoints/CaptchaCheckpoint";
import { ActionCheckpoint } from "../checkpoints/ActionCheckpoint";
import { SelectionCheckpoint } from "../checkpoints/SelectionCheckpoint";
import { OtpOrInAppValidationCheckpoint } from "../checkpoints/OtpOrInAppValidationCheckpoint";
import type {
  AuthenticationCheckpoint,
  AuthenticationResponse,
} from "../../lib/unipile";

export function CredentialsFlowContainer({
  children,
}: {
  children: (
    handleSuccess: (data: StartAuthIntentResponse) => void,
  ) => React.ReactNode;
}) {
  const [checkpoint, setCheckpoint] = useState<AuthenticationCheckpoint>();
  const [account, setAccount] = useState<GetAccountResponse>();

  const handleSuccess = useCallback((data: AuthenticationResponse) => {
    if (data.object === "AuthenticationCheckpoint") {
      setCheckpoint(data);
      return;
    }

    if (data.object === "Account") {
      setCheckpoint(undefined);
      setAccount(data);
    }
  }, []);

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
      const channel = checkpoint.checkpoint.channel?.toLowerCase();
      return (
        <CodeInputCheckpoint
          title={`A one-time password has been sent${channel ? ` via ${channel}` : ""}`}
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

    if (type === "OTP_OR_IN_APP_VALIDATION") {
      return (
        <OtpOrInAppValidationCheckpoint
          intent_id={checkpoint.intent_id}
          channel={checkpoint.checkpoint.channel}
          onSuccess={handleSuccess}
        />
      );
    }

    if (type === "CONTRACT_SELECTION") {
      return (
        <SelectionCheckpoint
          title="Select a contract"
          name="contract"
          options={checkpoint.checkpoint.contracts.map(({ id, name }) => ({
            id,
            label: name,
          }))}
          intent_id={checkpoint.intent_id}
          action="solve"
          onSuccess={handleSuccess}
        />
      );
    }

    if (type === "CHALLENGE_SELECTION") {
      return (
        <SelectionCheckpoint
          title="Choose a verification method"
          name="challenge"
          options={checkpoint.checkpoint.challenges}
          intent_id={checkpoint.intent_id}
          action="request"
          onSuccess={handleSuccess}
        />
      );
    }

    if (type === "LOADING") {
      return (
        <ActionCheckpoint
          title="Authentication in progress"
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
