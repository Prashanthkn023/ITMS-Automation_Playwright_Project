# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: incident-management\incident_overview.spec.ts >> ITMS Incident Management - Overview and List Testing >> TC_IM_13 - Verify the working of reset button functionality inside the filter table button (Control Presence Check) @functional
- Location: tests\incident-management\incident_overview.spec.ts:65:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "loginPage".
```

# Page snapshot

```yaml
- generic [ref=e8]:
  - paragraph [ref=e12]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
  - generic [ref=e13]:
    - textbox "example@gctp.in" [ref=e20]: Prashanth@gctp.in
    - generic [ref=e23]:
      - textbox "*******" [ref=e27]: Prashanth@123
      - button "toggle password visibility" [ref=e29] [cursor=pointer]
    - button "Login" [active] [ref=e33] [cursor=pointer]
    - button "Forgot password ?" [ref=e35] [cursor=pointer]
    - generic:
      - paragraph
  - generic [ref=e36]:
    - button [ref=e40]:
      - link "Contact US" [ref=e41] [cursor=pointer]:
        - /url: /contactUs
    - button [ref=e43]:
      - link "Privacy Policy" [ref=e44] [cursor=pointer]:
        - /url: /privacyPolicy
```