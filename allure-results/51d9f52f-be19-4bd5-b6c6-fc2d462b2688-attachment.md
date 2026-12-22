# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: incident-management\incident_details.spec.ts >> ITMS Incident Management - Detailed View Testing >> TC_IM_18 - Verify the status is being captured for every incident in incident management page (Visibility Check) @functional
- Location: tests\incident-management\incident_details.spec.ts:41:5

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
        - button "CHENNAI" [ref=e18] [cursor=pointer]
        - generic [ref=e25]:
          - combobox [ref=e26] [cursor=pointer]: English
          - textbox [aria-hidden]: en
        - button "incident notifications" [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: "0"
        - button "theme" [ref=e31] [cursor=pointer]
        - button "account of current user" [ref=e34] [cursor=pointer]
  - generic [ref=e38]:
    - generic [ref=e39]:
      - generic [ref=e40]: Map View
      - tablist [ref=e45]:
        - tab "ITMS" [selected] [ref=e46] [cursor=pointer]
        - tab "LIVE MONITORING" [ref=e47] [cursor=pointer]
      - generic [ref=e49]: 22-12-2026 01:07 PM
    - tabpanel [ref=e51]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - generic:
            - generic:
              - button "+" [ref=e58] [cursor=pointer]
              - button "−" [ref=e59] [cursor=pointer]
            - button "⤢" [ref=e61] [cursor=pointer]
        - generic [ref=e62] [cursor=pointer]
        - generic [ref=e66] [cursor=pointer]
        - generic [ref=e69] [cursor=pointer]
        - generic [ref=e72] [cursor=pointer]: LEGENDS
        - generic [ref=e75] [cursor=pointer]
        - generic [ref=e78] [cursor=pointer]:
          - generic [ref=e79]:
            - generic [ref=e80]: Start Date
            - generic [ref=e81]:
              - textbox "Start Date" [ref=e82]:
                - /placeholder: MM/DD/YYYY
                - text: 12/21/2026
              - button "Choose date, selected date is Dec 21, 2026" [ref=e84]
          - generic [ref=e87]:
            - generic [ref=e88]: End Date
            - generic [ref=e89]:
              - textbox "End Date" [ref=e90]:
                - /placeholder: MM/DD/YYYY
                - text: 12/22/2026
              - button "Choose date, selected date is Dec 22, 2026" [ref=e92]
          - button "Apply" [ref=e95]
```