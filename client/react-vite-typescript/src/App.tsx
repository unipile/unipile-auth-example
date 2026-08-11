import { useState } from "react";
import { WhatsApp } from "./components/WhatsApp";
import { LinkedIn } from "./components/LinkedIn";
import { Google } from "./components/Google";
import { Outlook } from "./components/Outlook";
import { Telegram } from "./components/Telegram";
import { Imap } from "./components/Imap";
import { Instagram } from "./components/Instagram";

function App() {
  const [provider, setProvider] = useState<
    | "whatsapp"
    | "telegram"
    | "linkedin"
    | "instagram"
    | "google"
    | "outlook"
    | "imap"
  >();

  if (provider === "whatsapp") return <WhatsApp />;
  if (provider === "linkedin") return <LinkedIn />;
  if (provider === "instagram") return <Instagram />;
  if (provider === "google") return <Google />;
  if (provider === "outlook") return <Outlook />;
  if (provider === "telegram") return <Telegram />;
  if (provider === "imap") return <Imap />;

  return (
    <div>
      <h1>Unipile</h1>
      <button onClick={() => setProvider("whatsapp")}>WhatsApp</button>
      <button onClick={() => setProvider("linkedin")}>LinkedIn</button>
      <button onClick={() => setProvider("instagram")}>Instagram</button>
      <button onClick={() => setProvider("google")}>Google</button>
      <button onClick={() => setProvider("outlook")}>Outlook</button>
      <button onClick={() => setProvider("telegram")}>Telegram</button>
      <button onClick={() => setProvider("imap")}>IMAP</button>
    </div>
  );
}

export default App;
