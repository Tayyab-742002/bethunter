# Product Requirements Document: "AutoArb" (Automated Arbitrage Bot)

| **Document Status:** | Draft                                |
| :------------------- | :----------------------------------- |
| **Author:**          | [Your Name/Project Manager]          |
| **Stakeholders:**    | [Engineer Lead, UI/UX Lead, QA Lead] |
| **Last Updated:**    | October 25, 2025                     |

---

## 1. Introduction

### 1.1. Purpose

This document outlines the product requirements for "AutoArb," a Windows desktop application designed to automate sports betting strategies. The primary goal is to provide users with a tool that automatically finds and places profitable bets, specifically **Surebets** (arbitrage) and **Valuebets**, across multiple online bookmakers.

### 1.2. The Problem

Sports bettors who try to profit from arbitrage (surebets) or value betting face several significant challenges:

- **Speed:** Profitable opportunities disappear in seconds. Manual betting is too slow to capture them.
- **Complexity:** Tracking and comparing odds across dozens of bookmakers simultaneously is humanly impossible.
- **Risk:** Manual calculation and bet placement are prone to costly errors.
- **Time:** The process is a 24/7, high-effort job.

### 1.3. The Solution

AutoArb is a "set-and-forget" desktop bot. Users connect their bookmaker accounts, configure their desired strategies and risk parameters, and start the bot. The application will then run 24/7 on their machine, automatically scraping odds, identifying opportunities, calculating stakes, and placing bets on their behalf to generate a profit.

---

## 2. Target Audience & User Personas

- **Persona 1: The Rookie ("Essential" Tier)**

  - **Who:** A sports bettor new to arbitrage.
  - **Bankroll:** Small (e.g., £100).
  - **Needs:** A simple, safe, and easy-to-use interface. Prefers the "Surebet" mode for guaranteed, low-risk profit. Needs clear defaults and guidance.

- **Persona 2: The Advanced User ("Elite" Tier)**

  - **Who:** An experienced bettor with a good understanding of variance and value.
  - **Bankroll:** Medium (e.g., £1,000+).
  - **Needs:** More control. Wants to use "Valuebet" mode for higher potential returns, is comfortable with risk, and wants to filter specific sports, leagues, and markets.

- **Persona 3: The Professional ("Expert" Tier)**
  - **Who:** A professional bettor managing a large bankroll.
  - **Bankroll:** Large (e.g., £2,500+).
  - **Needs:** Granular control over all parameters, advanced proxy management to avoid detection, and robust error handling. Every second of downtime is lost money.

---

## 3. Goals & Objectives

| Goal                        | Metric                                                                                         |
| :-------------------------- | :--------------------------------------------------------------------------------------------- |
| **User Goal (Profit):**     | Enable users to generate a positive, automated ROI on their betting bankroll.                  |
| **User Goal (Automation):** | Drastically reduce the manual time and effort required for arbitrage/value betting.            |
| **Business Goal:**          | Achieve a high trial-to-paid conversion rate by proving demonstrable value and reliability.    |
| **Technical Goal:**         | Build a stable, high-performance application with a modular architecture for easy maintenance. |

---

## 4. Features & Requirements (Functional)

### Epic 1: Onboarding & Security

_The user must be able to securely set up their account and credentials._

- **Feature 1.1: Master Account**
  - **Requirement:** User can create and log in to a master "AutoArb" account (this will be used for profile syncing).
- **Feature 1.2: Local Encryption Key**
  - **Requirement:** On the _first_ local launch, the application _must_ force the user to create a local, irrecoverable encryption key (master password).
  - **Requirement:** This key is _never_ stored on our servers.
  - **Requirement:** This key is used to encrypt/decrypt all sensitive data (bookmaker credentials) stored in the local database.
  - **Requirement:** The app must warn the user that if this key is lost, their data is unrecoverable.

### Epic 2: Configuration & Profile Management

_The user must be able to create and manage one or more betting strategies._

- **Feature 2.1: Betting Profiles**
  - **Requirement:** User can create, name, edit, and delete "Betting Profiles."
  - **Requirement:** All profile configurations (non-sensitive) must be saved in the cloud and synced across the user's devices.
  - **Requirement:** User can activate or deactivate a profile. Only one profile can be active at a time.
- **Feature 2.2: Bookmaker Management**
  - **Requirement:** User can add bookmaker accounts to a profile from a predefined list of supported sites (e.g., for Spain, UK, Italy).
  - **Requirement:** User must input their username and password for each bookmaker. This data must be immediately encrypted with the local key.
  - **Requirement:** User can activate/deactivate specific bookmakers within a profile.
  - **Requirement:** User can set a bookmaker as "Primary" or "Secondary" to manage bet placement stability.

### Epic 3: Bot Strategy & Parameter Control

_The user must have granular control over the bot's betting logic._

- **Feature 3.1: Bet Mode Selection**
  - **Requirement:** Within a profile, the user _must_ select one of two modes:
    1.  **Surebet Mode:** (Guaranteed profit, lower volatility).
    2.  **Valuebet Mode:** (Positive expected value, higher volatility).
- **Feature 3.2: Event & Market Filters**
  - **Requirement:** User can filter which events the bot will scan.
  - **Requirement:** Filters must include: Sports, Leagues, and Markets (e.g., 1x2, Over/Under).
  - **Requirement:** Must provide a "Select All / Deselect All" default.
- **Feature 3.3: Financial Parameters**
  - **Requirement:** User can set a **Maximum/Minimum Profitability** threshold (e.g., "Only place surebets between 1.5% and 5%").
  - **Requirement:** User can set a **Maximum Investment per Bet** (as a fixed currency amount or a % of the total bankroll).
  - **Requirement:** User can set a **Minimum Stake per Bet**.
- **Feature 3.4: Behavior Parameters (Anti-Detection)**
  - **Requirement:** User can set a **Bet Interval Timing** (e.g., "Place bets at a random interval between 150 and 400 seconds") to simulate human behavior.
  - **Requirement:** User can set a **Bet Deviation** (e.g., round stakes to the nearest £1) to make bets look less robotic.
  - **Requirement:** User can configure settings to handle **odds changes** and **bookmaker limitations**.
  - **Requirement:** User can configure a setting to **avoid placing single/unbalanced bets** if one leg of a surebet fails.

### Epic 4: Bot Operation & Dashboard

_The user must be able to run the bot and clearly understand its status._

- **Feature 4.1: Bot Control**
  - **Requirement:** The UI must have a clear, unmistakable "START BOT" / "STOP BOT" control.
  - **Requirement:** The bot's status (e.g., "Running," "Stopped," "Error") must be visually obvious at all times.
- **Feature 4.2: Main Dashboard**
  - **Requirement:** Must display a real-time feed/log of bot actions (e.g., "Scanning...", "Surebet found...", "Placing bet...").
  - **Requirement:** Must display a list of all active and completed bets.
  - **Requirement:** Must display key statistics: Total P/L, Daily P/L, Total Bets Placed.
  - **Requirement:** Must display current balances for all active bookmaker accounts.

### Epic 5: Advanced Features & Integrations

- **Feature 5.1: Proxy Management**
  - **Requirement:** The application must have a settings area where users can add, edit, and manage a list of residential proxies.
  - **Requirement:** The bot's automation engine must route all bookmaker traffic through these proxies.
- **Feature 5.2: Odds Provider Filtering**
  - **Requirement:** The system must know which bookmakers share the same odds provider.
  - **Requirement:** The user must be able to enable a filter to _prevent_ the bot from trying to place a surebet between two bookmakers that use the same odds feed (as this is impossible).
- **Feature 5.3: Notifications**
  - **Requirement:** The application must provide native Windows notifications for critical events (e.g., "Successful Bet Placed," "Login Failed").
  - **Requirement:** The UI must include a link to a "Telegram Channel" for official software updates and news.

---

## 5. User Stories

| Epic               | User Story                                                                                                                                                               |
| :----------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Onboarding**     | "As a new user, I want to be forced to create a single, secure master password so I can confidently store all my bookmaker logins in one place."                         |
| **Configuration**  | "As an advanced user, I want to create a 'Weekend Football' profile, activate 5 of my 8 bookmaker accounts, and set the mode to 'Surebets' with a minimum profit of 1%." |
| **Operation**      | "As a user, I want to press 'Start' and see a live log of the bot's actions so I know it's working correctly and finding bets for me."                                   |
| **Anti-Detection** | "As a professional user, I want to set a random bet interval and rounded stakes so that my betting pattern appears human and I avoid having my accounts limited."        |
| **Advanced**       | "As a professional user, I want to assign a different residential proxy to each of my bookmaker accounts to maximize my account's lifespan."                             |

---

## 6. Non-Functional Requirements

- **6.1. Platform:**
  - The application _must_ be a native Windows Desktop application (Target: Windows 10 & 11).
- **6.2. Performance:**
  - **Speed:** The time from scraping odds to identifying an opportunity must be near-instantaneous. The bot must be able to place a bet (from detection to confirmation) in seconds.
  - **Reliability (Uptime):** The bot must be able to run 24/7 without crashing. It needs robust error handling for website changes, login failures, CAPTCHAs, and internet disconnects.
- **6.3. Security:**
  - All sensitive user data (bookmaker credentials) _must_ be stored encrypted on the user's local machine. At no point should this data be transmitted to or stored on a central server.
  - All communication with the master server (for profile syncing, authentication) _must_ be over HTTPS.
- **6.4. Maintainability (CRITICAL):**
  - The web automation/scraping logic for _each bookmaker_ must be built as a separate, self-contained module.
  - **Reason:** Bookmaker websites change their layout constantly to break bots. The architecture must allow the development team to fix and deploy an update for a single bookmaker module (via an auto-updater) without rebuilding the entire application.
- **6.5. Data Storage:**
  - A local database (e.g., **SQLite**) must be bundled with the app to store bet history, logs, and encrypted credentials.

---

## 7. Assumptions & Constraints

- **Assumption:** Users will purchase and provide their own third-party residential proxies.
- **Assumption:** Users understand the inherent risks of sports betting.
- **Assumption:** Users understand that using automation is against the Terms of Service of most bookmakers and can lead to account limitations or closure.
- **Constraint:** The application's success is 100% dependent on its ability to bypass the anti-bot and anti-scraping measures of third-party websites.
- **Constraint:** The initial release will only support a specific list of bookmakers in the UK, Spain, and Italy.

---

## 8. Success Metrics

- **Activation:** % of trial users who successfully add at least one bookmaker account and run the bot for >1 hour.
- **Engagement:** Average number of bot-hours run per user per week.
- **Reliability:** Ratio of successful bets vs. failed bet attempts (due to errors, odds changes, etc.).
- **Retention:** % of trial users who convert to a paid subscription.
- **Support:** Volume of support tickets related to broken bookmaker scrapers (this is a key health metric for maintenance).
