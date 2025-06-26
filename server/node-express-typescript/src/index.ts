import express, { Request, Response } from "express";
import cors from "cors";
import parser from "body-parser";
import "dotenv/config";

import { Unipile } from "unipile";

const unipile = new Unipile(process.env.UNIPILE_API_KEY || "");

const app = express();

app.use(cors());

app.use(parser.json());
app.use(parser.urlencoded({ extended: true }));
app.use(express.json());

app.post("/auth-intent", async (req: Request, res: Response) => {
  const response = await unipile.authIntent.startAuthIntent(req.body);

  // Handle error
  if (response.error || !response.data) {
    res
      .status(response.error?.status || 500)
      .send(response.error?.type || "Internal Server Error");

    return;
  }

  // Return the Account, AuthenticationCheckpoint, AuthenticationQrCode or OauthUrl
  res.send(response.data);
});

app.post("/solve-checkpoint", async (req: Request, res: Response) => {
  const response = await unipile.authIntent.solveCheckpoint(req.body);

  // Handle error
  if (response.error || !response.data) {
    console.error(response.error);
    res
      .status(response.error?.status || 500)
      .send(response.error?.type || "Internal Server Error");

    return;
  }

  // Return the Account, AuthenticationCheckpoint or AuthenticationQrCode
  res.send(response.data);
});

app.get("/oauth-callback", async (req: Request, res: Response) => {
  // Get the full Account object
  const response = await unipile.accounts.getAccount(
    req.query.account_id as string
  );

  // Handle error
  if (response.error || !response.data) {
    console.error(response.error);
    res
      .status(response.error?.status || 500)
      .send(response.error?.type || "Internal Server Error");

    return;
  }

  res.send(`Account ${response.data.name} is successfully authenticated`);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
