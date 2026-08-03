import express, { Request, Response } from "express";
import cors from "cors";
import parser from "body-parser";
import "dotenv/config";

import { UnipileCustomAuth, UnipileAccounts } from "unipile";

const key = process.env.UNIPILE_API_KEY ?? "";

const customAuthApi = new UnipileCustomAuth({ key });
const accountsApi = new UnipileAccounts({ key });

const app = express();

app.use(cors());

app.use(parser.json());
app.use(parser.urlencoded({ extended: true }));
app.use(express.json());

app.post("/auth-intent", async (req: Request, res: Response) => {
  const response = await customAuthApi.startAuthIntent({
    body: req.body,
  });

  // Handle Errors
  if (response.error) {
    res.status(response.response.status).json(response.error);
    return;
  }

  res.json(response.data);
});

app.post("/solve-checkpoint", async (req: Request, res: Response) => {
  const response = await customAuthApi.solveCheckpoint({
    body: req.body,
  });

  // Handle Errors
  if (response.error) {
    res.status(response.response.status).json(response.error);
    return;
  }

  res.json(response.data);
});

app.get("/oauth-callback", async (req: Request, res: Response) => {
  const account_id = req.query.account_id;
  if (typeof account_id !== "string") {
    res.status(400).type("text/plain").send("Missing account_id");
    return;
  }

  const response = await accountsApi.getAccount({ path: { account_id } });

  // Handle Errors
  if (response.error) {
    res.status(response.response.status).json(response.error);
    return;
  }

  const accountName = response.data?.name ?? response.data?.id ?? "";
  res.type("text/plain").send(
    `Account ${accountName} is successfully authenticated`,
  );
});

app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
