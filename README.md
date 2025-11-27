# 🎮 PSN Trophy & Game Scraper

**Extract game progress, trophy counts, and user levels from the PlayStation Network (PSN).**

This Actor connects directly to the official Sony PlayStation API to fetch user data. It automatically handles PS5 and PS4 data structures and outputs a clean, flat table perfect for Excel, Google Sheets, or database integration.

---

## 🚨 IMPORTANT: Setup & Authentication

To use this scraper, you must provide a Sony Authentication Token (NPSSO). This acts as your "password" for the API.

### 🛑 How to get your NPSSO Token (Required)

You cannot generate this automatically. You must perform these manual steps once every ~2 months (when the token expires).

1.  **Login to PlayStation:**
    Open your browser and log in to [PlayStation.com](https://www.playstation.com/).

2.  **Access the Token Page:**
    In the **same browser tab**, visit this specific Sony URL:
    👉 **[https://ca.account.sony.com/api/v1/ssocookie](https://ca.account.sony.com/api/v1/ssocookie)**

3.  **Copy the Code:**
    You will see a raw text response on the screen. Look for the 64-character string next to `"npsso"`.
    
    It will look like this:
    ```json
    {"npsso": "<COPY_THIS_LONG_STRING_OF_LETTERS_AND_NUMBERS>"}
    ```

4.  **Paste into Input:**
    Copy that string (without quotes) and paste it into the **`npsso`** field in the scraper input.

> **⚠️ Security Warning:** This token gives full access to your PSN account. **NEVER** share it publicly. Treat it like a password.

---

## ✨ Features

* **Universal Support:** Works for PS5, PS4, PS3, and PS Vita games.
* **Privacy Aware:** Can scrape your own private data (if you provide your NPSSO) or public data of other users.
* **Excel Ready:** Outputs a flattened table structure—no messy nested JSON.
* **Smart Rate Limiting:** Includes built-in delays to prevent IP bans from Sony.

---

## 📥 Input Parameters

| Field | Type | Required | Description |
|---|---|---|---|
| `npsso` | String | **Yes** | The 64-character token obtained from the steps above. |
| `username` | String | **Yes** | The PSN Online ID (Username) you want to scrape. |

---

## 📊 Output Data

The scraper produces a dataset where **one row = one game**.

### Example Output (Table View)

| User Name | Game Title | Platform | Progress % | Earned Total | Last Updated |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Eshaam_za` | **Elden Ring** | PS5 | 45 | 12 | 2025-11-23... |
| `Eshaam_za` | **Minecraft** | PS4 | 82 | 40 | 2025-10-10... |

### JSON Schema
```json
{
  "User Name": "Eshaam_za",
  "User Level": 342,
  "Game Title": "Elden Ring",
  "Platform": "PS5",
  "Progress %": 45,
  "Earned Total": 12,
  "Platinums": 0,
  "Golds": 2,
  "Silvers": 5,
  "Bronzes": 5,
  "Last Updated": "2025-11-23T07:24:37Z"
}


Here is a production-ready README.md. I have designed it to look professional on the Apify Store, with a specific focus on the Authentication step to ensure users don't get stuck.

Create a file named README.md in your root folder and paste this in:

Markdown

# 🎮 PSN Trophy & Game Scraper

**Extract game progress, trophy counts, and user levels from the PlayStation Network (PSN).**

This Actor connects directly to the official Sony PlayStation API to fetch user data. It automatically handles PS5 and PS4 data structures and outputs a clean, flat table perfect for Excel, Google Sheets, or database integration.

---

## 🚨 IMPORTANT: Setup & Authentication

To use this scraper, you must provide a Sony Authentication Token (NPSSO). This acts as your "password" for the API.

### 🛑 How to get your NPSSO Token (Required)

You cannot generate this automatically. You must perform these manual steps once every ~2 months (when the token expires).

1.  **Login to PlayStation:**
    Open your browser and log in to [PlayStation.com](https://www.playstation.com/).

2.  **Access the Token Page:**
    In the **same browser tab**, visit this specific Sony URL:
    👉 **[https://ca.account.sony.com/api/v1/ssocookie](https://ca.account.sony.com/api/v1/ssocookie)**

3.  **Copy the Code:**
    You will see a raw text response on the screen. Look for the 64-character string next to `"npsso"`.
    
    It will look like this:
    ```json
    {"npsso": "<COPY_THIS_LONG_STRING_OF_LETTERS_AND_NUMBERS>"}
    ```

4.  **Paste into Input:**
    Copy that string (without quotes) and paste it into the **`npsso`** field in the scraper input.

> **⚠️ Security Warning:** This token gives full access to your PSN account. **NEVER** share it publicly. Treat it like a password.

---

## ✨ Features

* **Universal Support:** Works for PS5, PS4, PS3, and PS Vita games.
* **Privacy Aware:** Can scrape your own private data (if you provide your NPSSO) or public data of other users.
* **Excel Ready:** Outputs a flattened table structure—no messy nested JSON.
* **Smart Rate Limiting:** Includes built-in delays to prevent IP bans from Sony.

---

## 📥 Input Parameters

| Field | Type | Required | Description |
|---|---|---|---|
| `npsso` | String | **Yes** | The 64-character token obtained from the steps above. |
| `username` | String | **Yes** | The PSN Online ID (Username) you want to scrape. |

---

## 📊 Output Data

The scraper produces a dataset where **one row = one game**.

### Example Output (Table View)

| User Name | Game Title | Platform | Progress % | Earned Total | Last Updated |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Eshaam_za` | **Elden Ring** | PS5 | 45 | 12 | 2025-11-23... |
| `Eshaam_za` | **Minecraft** | PS4 | 82 | 40 | 2025-10-10... |

### JSON Schema
```json
{
  "User Name": "Eshaam_za",
  "User Level": 342,
  "Game Title": "Elden Ring",
  "Platform": "PS5",
  "Progress %": 45,
  "Earned Total": 12,
  "Platinums": 0,
  "Golds": 2,
  "Silvers": 5,
  "Bronzes": 5,
  "Last Updated": "2025-11-23T07:24:37Z"
}


❓ Troubleshooting
Q: I get a "403 Access Denied" or "Authentication Failed" error. A: Your NPSSO token has expired. Sony expires them automatically every 2 months or if you change your password. Go back to the "Setup" section and get a new token.

Q: I can't see games for a specific user. A: If you are scraping someone else, they might have their Game Privacy Settings set to "No One" or "Friends Only". The API cannot bypass these privacy settings.

Q: Why is "Platinums" 0? A: Not all games have Platinum trophies. Smaller indie games or DLCs often only have Bronze, Silver, and Gold.