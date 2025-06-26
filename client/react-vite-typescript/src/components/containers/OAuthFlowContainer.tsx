import { startAuthIntent } from "../../lib/unipile";

export function OAuthFlowContainer({
  provider,
}: {
  provider: "outlook" | "google";
}) {
  const handleClick = async () => {
    const response = await startAuthIntent({
      provider,
      oauth_callback_redirect_uri: "http://localhost:3000/oauth-callback",
    });

    if (response.object === "OauthUrl") {
      window.location.href = response.url;
    }
  };

  return <button onClick={handleClick}>Sign in with {provider}</button>;
}
