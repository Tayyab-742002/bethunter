# App Workflow Document: "AutoArb"

## 1. Introduction

This document details the user flows and application logic for the "AutoArb" Windows desktop application. It illustrates the user's journey from first-time installation to daily operation, based on the features defined in the Product Requirements Document (PRD).

## 2. Legend

To clarify the flow diagrams, the following legend is used:

- `[Screen / UI State]`
- `(User Action)`
- `{System Process / Decision}`
- `->` (Represents a flow to the next step)

---

## 3. Workflow 1: First-Time User Onboarding

This workflow covers the user's experience launching the application for the very first time. This is a one-time process.

[App Launch (First Time)]
|
v
[Welcome Screen]
|
+-> (User clicks 'Get Started')
|
v
[Create Local Encryption Key Screen]
| (User inputs and confirms a master password)
|
v
[Encryption Key Warning Modal]
| (Text: "This key is irrecoverable and _cannot_ be reset. It is used to encrypt all your sensitive data locally. Do you understand and accept?")
|
+-> (User clicks 'I Accept')
|
v
[Master Account Login / Register Screen]
| (Purpose: To sync non-sensitive profile configurations to the cloud)
|
+-> {User has an account?}
|
+-> (Yes) -> (User Logs In) -> [Syncing Profiles...] -> [Main Dashboard]
|
+-> (No) -> (User Registers) -> [Email Verification Step] -> (User Logs In) -> [Main Dashboard]
|
v
[Main Dashboard (Empty State)]
| (The dashboard is empty, with a prompt: "Welcome! Create your first betting profile to get started.")
|
+-> (User clicks 'Create Profile')
|
v
[Go to Workflow 2: Configuration]

---

## 4. Workflow 2: Configuration & Profile Management

This workflow covers how a user creates, selects, and edits a betting profile.

[Main Dashboard]
|
+-> (User clicks 'Profiles' or 'Settings')
|
v
[Profile Management Screen]
|
+-> (User clicks 'New Profile') -> [Profile Configuration Screen (New)]
|
+-> (User selects existing profile and clicks 'Edit') -> [Profile Configuration Screen (Loaded)]

---

### 4.1 Sub-Workflow: Editing a Profile

This flow occurs within the `[Profile Configuration Screen]`.

1.  **Name Profile:**

    - `(User enters profile name: e.g., "Weekend Football")`

2.  **Select Mode:**

    - `(User selects 'Surebet Mode' OR 'Valuebet Mode' radio button)`

3.  **Manage Bookmakers:**

    - `[Bookmaker List]`
    - `-> (User clicks 'Add Bookmaker') -> [Bookmaker Selection Modal]`
    - `-> (User selects 'Bookmaker A') -> [Credential Input Modal]`
    - `-> (User enters username/password) -> (User clicks 'Save')`
    - `-> (System encrypts and saves credentials locally)`
    - `-> (User repeats for 'Bookmaker B', 'Bookmaker C')`
    - `-> (User toggles 'Active' switch for Bookmakers A & B)`

4.  **Set Filters:**

    - `-> (User clicks 'Edit Filters') -> [Filters Modal]`
    - `-> (User checks 'Football', 'Tennis')`
    - `-> (User checks 'UK > Premier League', 'Spain > La Liga')`
    - `-> (User checks '1x2', 'Over/Under 2.5')`
    - `-> (User clicks 'Save Filters')`

5.  **Set Parameters (Financial & Behavior):**

    - `-> (User sets 'Min Profit %' to 1.5)`
    - `-> (User sets 'Max Investment' to 50)`
    - `-> (User sets 'Bet Interval' to 150-400 seconds)`

6.  **Save Profile:**
    - `-> (User clicks 'Save Profile')`
    - `-> {Sync to Cloud}`
    - `-> [Returns to Main Dashboard]`

### 4.2 Sub-Workflow: Setting Proxies

This is a global setting, not per-profile.

[Main Dashboard]
|
+-> (User clicks 'Settings' -> 'Advanced')
|
v
[Proxy Management Screen]
|
+-> (User clicks 'Add Proxy')
|
v
[Proxy Input Modal]
| (User inputs IP, port, user, pass)
|
+-> (User clicks 'Save')
|
v
(Proxy is added to the list and is available for the bot to use)

---

## 5. Workflow 3: Core Operational Loop (Daily Use)

This is the "happy path" for a returning user with a configured profile.

[Main Dashboard]
|
+-> (User selects 'Weekend Football' from profile dropdown)
|
v
(UI updates to show the selected profile's settings)
|
+-> (User clicks 'START BOT')
|
v
[UI State: Initializing]
| (Log shows: "Bot starting...", "Loading profile...", "Connecting proxies...")
|
+-> {Bot Sub-Routine: Initialization}
|
v
{All required bookmaker logins successful?}
|
+-> (YES) -> [UI State: Running]
| | (Log shows: "Successfully logged in.", "Scanning for opportunities...")
| |
| +-> (User clicks 'STOP BOT') -> [UI State: Stopping...] -> [UI State: Stopped]
| |
| +-> {Opportunity Found & Verified} -> [Bot Sub-Routine: Place Bet]
| |
| +-> (Bet cycle completes) -> [UI State: Running] (Loop continues)
|
+-> (NO) -> [UI State: Error]
| (Log shows: "Error: Failed to log in to [Bookmaker A]. Check credentials or proxy.")
| (Windows Notification fires: "Bot failed to start")
|
v
[UI State: Stopped]

---

## 6. Workflow 4: Key Bot Sub-Routines (Internal Logic)

### 6.1 Sub-Routine: Bot Initialization

_Triggered by user clicking 'START BOT'._

1.  `{Load Profile}`: Read selected profile's settings (Bookmakers, Filters, Parameters).
2.  `{Load Proxies}`: Load the global proxy list.
3.  `{Loop for each ACTIVE bookmaker in profile}`:
    a. `{Assign Proxy}`: Pick a proxy from the list.
    b. `{Launch Automation Browser}`: Open a new, headless browser instance with the proxy.
    c. `{Decrypt Credentials}`: Use local encryption key to get user/pass.
    d. `{Attempt Login}`: Navigate to site and log in.
    e. `{Verify Login}`: Check for a successful login.
    f. `{Handle Failure}`: If login fails, log the error and stop.
4.  `{Report Status}`: If all logins succeed, report "Success" to UI. If any fail, report "Error" and stop.

### 6.2 Sub-Routine: Bet Placement (Surebet Example)

_Triggered by `{Opportunity Found}` during the 'Running' state._

1.  `{Identify}`: Surebet found: 2.1% profit on "Man Utd vs. Chelsea 1x2".
    - Leg 1: Man Utd (Bookmaker A) @ 2.5
    - Leg 2: Draw/Chelsea (Bookmaker B) @ 1.8
2.  `{Filter Check}`:
    - Profit > Min Profit (2.1% > 1.5%)? -> **Pass**
    - Sport = Football? -> **Pass**
    - League = Premier League? -> **Pass**
    - Bookmakers A & B are active? -> **Pass**
    - Bookmakers A & B use different odds providers? -> **Pass**
3.  `{Calculate}`:
    - `{Check Stake Parameters}`: Max Investment = £50.
    - `{Calculate Stakes}`: Stake 1 = £28.80, Stake 2 = £21.20.
    - `{Apply Behavior Filter}`: (e.g., "Round to nearest £1") -> New stakes: £29, £21.
4.  `{Execute}`:
    a. `{Place Bet 1}`: Navigate Bookmaker A browser to event, place £29 bet.
    b. `{Verify Bet 1}`: Get confirmation.
    c. `{Place Bet 2}`: Navigate Bookmaker B browser to event, place £21 bet.
    d. `{Verify Bet 2}`: Get confirmation.
5.  `{Log}`:
    - `{Handle Success}`: Both bets placed. Log success to UI ("2.1% Surebet HIT..."). Update database and P/L.
    - `{Handle Failure}`: Go to **Workflow 6.3**.

### 6.3 Sub-Routine: Error Handling (Unbalanced Bet)

_Triggered if one leg of a surebet fails during placement._

1.  `{Execute Bet 1}`: (Bookmaker A) -> **Success**.
2.  `{Execute Bet 2}`: (Bookmaker B) -> **FAILED** (Reason: Odds changed).
3.  `{Log CRITICAL Error}`:
    - Log to UI: "CRITICAL: UNBALANCED BET! Bet 1 (£29) placed, Bet 2 (£21) failed."
    - Log to database with details.
4.  `{Notify User}`:
    - Fire immediate Windows Notification: "UNBALANCED BET DETECTED".
5.  `{Check Profile Setting}`:
    - `{If 'Stop on Failure' is ON}` -> [UI State: Stopping...] -> [UI State: Error].
    - `{If 'Stop on Failure' is OFF}` -> (Log and continue scanning).
6.  `{Future Consideration}`: An "Auto-Hedge" feature could be triggered here to place the best available covering bet. This is out of scope for MVP.
