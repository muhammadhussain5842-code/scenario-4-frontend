# Scenario 4 - Frontend Solution Plan

## Component Tree Plan
- App (Main Wrapper & Router)
  - Navbar (Shared)
  - Pages:
    - Register (Controlled Form + Client Validation)
    - Login (Controlled Form + JWT Storage)
    - Dashboard (Protected Route)
      - NoteForm (Create & Edit Notes)
      - NoteCard (Display, Pin, and Delete individual note)

## Token Storage Trade-offs
We are storing the JWT token in `localStorage`. 
- **Pros:** Very easy to implement, persists even if the user refreshes the browser tab.
- **Cons:** Vulnerable to Cross-Site Scripting (XSS) attacks. If an attacker injects a malicious script, they can read the token. A more secure alternative for production is using HTTP-only cookies.
