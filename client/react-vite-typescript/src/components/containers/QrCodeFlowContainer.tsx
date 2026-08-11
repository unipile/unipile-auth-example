import qrcode from "qrcode";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GetAccountResponse } from "@unipile/sdk";
import type { AuthenticationResponse } from "../../lib/unipile";
import { solveCheckpoint, startAuthIntent } from "../../lib/unipile";

export function QrCodeFlowContainer({
  provider,
}: {
  provider: "whatsapp" | "telegram";
}) {
  const hasMounted = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [account, setAccount] = useState<GetAccountResponse>();
  const [shouldRetry, setShouldRetry] = useState(false);

  const handleSuccess = useCallback((response: AuthenticationResponse) => {
    if (response.object === "AuthenticationQrCode") {
      // Display the QR Code
      qrcode.toCanvas(canvasRef.current, response.qrcode);

      // Wait for the scan. This request can return a new QR Code if not scanned before a duration given by the provider.
      solveCheckpoint({ code: "", intent_id: response.intent_id })
        .then(handleSuccess)
        .catch((error) => {
          if (error.message === "provider/timeout") {
            setShouldRetry(true);
          } else {
            alert(error.message);
          }
        });
    }
    if (response.object === "Account") setAccount(response);
  }, []);

  const handleRetry = () => {
    setShouldRetry(false);
    startAuthIntent({
      provider,
      credentials: { qrcode: true },
    }).then(handleSuccess);
  };

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;

      // Request the QR Code
      startAuthIntent({
        provider,
        credentials: { qrcode: true },
      }).then(handleSuccess);
    }
  }, [handleSuccess, provider]);

  if (shouldRetry) {
    return <button onClick={handleRetry}>Retry</button>;
  }

  if (account) {
    return (
      <h1>
        Account {account.name || account.id} is successfully authenticated
      </h1>
    );
  }

  return (
    <div>
      <h1>{provider} Login</h1>
      <canvas ref={canvasRef} width={276} height={276}></canvas>
    </div>
  );
}
