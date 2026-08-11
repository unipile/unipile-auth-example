# Authenticate with Auth Intents

This repository contains a kind of open sourced version of the Hosted Auth, for many web technologies.

It is used as a support for our [Authenticate with Custom Auth](https://developer.unipile.com/v2.0/docs/authenticate-with-custom-auth) guide.

If you want a low-code solution to link Accounts, please refere to our [Hosted Auth](https://developer.unipile.com/v2.0/docs/authenticate-with-hosted-auth) guide.

# Introduction

To allow users to authenticate their accounts from within your application, the steps will vary depending on the authentication flow used by the provider:

- [Credentials Flow](https://developer.unipile.com/v2.0/docs/credentials-flow) : The provider accepts a set of credentials—such as a username and password, tokens, or connection parameters. During this process, the provider may also require the user to solve additional challenges like Two-Factor Authentication (2FA), One-Time Passwords (OTP), CAPTCHAs, in-app validations, verification-method selection, or contract selection.
- [QR Code Flow](https://developer.unipile.com/v2.0/docs/qr-code-flow) : The provider returns a QR code that must be displayed to the user. Your application should wait until the code is scanned and the authentication is completed. Each QR code have a short living time and must be refreshed when expired.
- [OAuth Flow](https://developer.unipile.com/v2.0/docs/oauth-flow): The provider uses a standard OAuth process, which involves redirecting the user to a login and consent screen. Once the user grants permission, they are redirected back to your application.

<br />

Here is what flow is used by each Provider. Follow the guide accordingly based on the provider integration guide.

| Provider          | Flow             |
| :---------------- | :--------------- |
| LinkedIn          | Credentials Flow |
| IMAP              | Credentials Flow |
| Instagram         | Credentials Flow |
| WhatsApp          | QR Code Flow     |
| Telegram          | QR Code Flow     |
| Google            | OAuth Flow       |
| Microsoft Outlook | OAuth Flow       |

# Provider integration guides

To learn how to build a custom auth wizard for specific channels, refer to provider integration guides :

- [Link email accounts](https://developer.unipile.com/v2.0/docs/link-email-accounts)
- [Link calendar accounts](https://developer.unipile.com/v2.0/docs/link-calendar-accounts)
- [Link WhatsApp accounts](https://developer.unipile.com/v2.0/docs/link-whatsapp-accounts)
- [Link LinkedIn accounts](https://developer.unipile.com/v2.0/docs/linkedin-link-accounts)
- [Link Instagram accounts](https://developer.unipile.com/v2.0/docs/link-instagram-accounts)
- [Link Telegram accounts](https://developer.unipile.com/v2.0/docs/link-telegram-accounts)
