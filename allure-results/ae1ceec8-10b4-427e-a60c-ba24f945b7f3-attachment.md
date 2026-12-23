# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: edge-cases\ITMS_Login_EdgeCases.spec.ts >> ITMS Login Corner and Edge Case Testing >> ITMS-LOGIN-EDGE-01 Timeout Configuration >> ITMS-LOGIN-EDGE-01 - Extreme input lengths (boundary value analysis) @edge
- Location: tests\edge-cases\ITMS_Login_EdgeCases.spec.ts:8:9

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\Admin\AppData\Local\ms-playwright\webkit-2388\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=16768
Call log:
  - <launching> C:\Users\Admin\AppData\Local\ms-playwright\webkit-2388\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=16768
  - [pid=16768] <gracefully close start>
  - [pid=16768] <kill>
  - [pid=16768] <will force kill>
  - [pid=16768] <process did exit: exitCode=3236495362, signal=null>
  - [pid=16768] starting temporary directories cleanup
  - [pid=16768] finished temporary directories cleanup
  - [pid=16768] <gracefully close end>

```