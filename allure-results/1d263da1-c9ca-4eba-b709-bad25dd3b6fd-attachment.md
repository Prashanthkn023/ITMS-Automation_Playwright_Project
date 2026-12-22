# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: incident-management\incident_details.spec.ts >> ITMS Incident Management - Detailed View Testing >> TC_IM_07 - Verify the steps of particular incident in Detailed view are reflecting same as used defined in SOP configuration (Visibility Check) @functional
- Location: tests\incident-management\incident_details.spec.ts:20:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "loginPage".
```

# Page snapshot

```yaml
- generic [ref=e8]:
  - paragraph [ref=e12]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
  - generic [ref=e13]:
    - textbox "example@gctp.in" [ref=e20]
    - generic [ref=e23]:
      - textbox "*******" [ref=e27]
      - button "toggle password visibility" [ref=e29] [cursor=pointer]
    - button "Login" [ref=e33] [cursor=pointer]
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