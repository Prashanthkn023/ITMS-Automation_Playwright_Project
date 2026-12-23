# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: edge-cases\ITMS_Login_EdgeCases.spec.ts >> ITMS Login Corner and Edge Case Testing >> ITMS-LOGIN-EDGE-04 - Rapid multiple login button clicks (debouncing) @edge
- Location: tests\edge-cases\ITMS_Login_EdgeCases.spec.ts:50:5

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\Admin\AppData\Local\ms-playwright\webkit-2388\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
<launched> pid=18412
Call log:
  - <launching> C:\Users\Admin\AppData\Local\ms-playwright\webkit-2388\Playwright.exe --inspector-pipe --disable-accelerated-compositing --headless --no-startup-window
  - <launched> pid=18412
  - [pid=18412] <gracefully close start>
  - [pid=18412] <kill>
  - [pid=18412] <will force kill>
  - [pid=18412] <process did exit: exitCode=3236495362, signal=null>
  - [pid=18412] starting temporary directories cleanup
  - [pid=18412] finished temporary directories cleanup
  - [pid=18412] <gracefully close end>

```