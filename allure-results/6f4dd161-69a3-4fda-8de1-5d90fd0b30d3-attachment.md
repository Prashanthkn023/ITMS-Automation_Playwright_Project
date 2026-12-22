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
- generic [ref=e4]:
  - banner [ref=e6]:
    - generic [ref=e7]:
      - button "menu" [ref=e8] [cursor=pointer]
      - generic [ref=e11]:
        - img "Nature" [ref=e12]
        - generic [ref=e13]:
          - generic [ref=e14]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
          - generic [ref=e15]: ஒருங்கிணைந்த போக்குவரத்து மேலாண்மை அமைப்பு
      - generic [ref=e16]:
        - generic: ‌
        - generic [ref=e19]:
          - combobox [ref=e20] [cursor=pointer]: English
          - textbox [aria-hidden]: en
        - button "incident notifications" [ref=e21] [cursor=pointer]:
          - generic [ref=e22]: "0"
        - button "theme" [ref=e25] [cursor=pointer]
        - button "account of current user" [ref=e28] [cursor=pointer]
  - generic [ref=e32]:
    - generic [ref=e33]:
      - generic [ref=e34]: Map View
      - tablist [ref=e39]:
        - tab "ITMS" [selected] [ref=e40] [cursor=pointer]
        - tab "LIVE MONITORING" [ref=e41] [cursor=pointer]
      - generic [ref=e42]: 22-12-2026 03:43 PM
    - tabpanel [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e47]:
          - generic:
            - generic:
              - button "+" [ref=e49] [cursor=pointer]
              - button "−" [ref=e50] [cursor=pointer]
            - button "⤢" [ref=e52] [cursor=pointer]
        - generic [ref=e53] [cursor=pointer]
        - generic [ref=e57] [cursor=pointer]
        - generic [ref=e60] [cursor=pointer]
        - generic [ref=e63] [cursor=pointer]: LEGENDS
        - generic [ref=e66] [cursor=pointer]
        - generic [ref=e69] [cursor=pointer]:
          - generic [ref=e70]:
            - generic [ref=e71]: Start Date
            - generic [ref=e72]:
              - textbox "Start Date" [ref=e73]:
                - /placeholder: MM/DD/YYYY
                - text: 12/21/2026
              - button "Choose date, selected date is Dec 21, 2026" [ref=e75]
          - generic [ref=e78]:
            - generic [ref=e79]: End Date
            - generic [ref=e80]:
              - textbox "End Date" [ref=e81]:
                - /placeholder: MM/DD/YYYY
                - text: 12/22/2026
              - button "Choose date, selected date is Dec 22, 2026" [ref=e83]
          - button "Apply" [ref=e86]
```