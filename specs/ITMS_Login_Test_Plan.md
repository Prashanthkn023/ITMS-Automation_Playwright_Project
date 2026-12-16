# ITMS Login Page Test Plan

## Application Overview

# Scope and safety
This plan is limited to the ITMS login page. It proposes additional scenarios only; it does not generate or run automation scripts. All scenarios that submit credentials or access protected routes must run only against an approved, isolated non-production environment with pre-provisioned test accounts. Never submit failed credentials to production, repeat invalid attempts against production, test account lockout or password reset against production, or modify application data. Use one controlled failed attempt per relevant test in non-production, with account-owner approval and any environment rate limits observed. Where the application contract does not define a boundary or expected normalization rule, record the result as a requirement clarification instead of inventing an expectation.

# Existing coverage
- Functional: configured valid-credential login and dashboard navigation (F01); presence of required attributes on both fields (F02-F04, without submitting the empty forms); invalid password and invalid username submissions, guarded from production and gated by `ALLOW_ACTIVE_TESTS=true` (F05-F06); password hide/show toggle (F07); Forgot Password navigation (F09). Remember Me and logout are skipped/unverified.
- Security: SQL/XSS payload handling in username/password fields (S01-S04), HTTPS (S05); username-enumeration comparison, CSRF validation, authenticated session cookie attributes, and session-ID rotation are skipped or conditional (S06-S10).
- Reliability: repeated invalid attempts are guarded to non-production (R01); account lockout and session expiry are skipped (R02-R03); network failure/interruption, concurrent login, rapid clicks, and simulated service unavailability are covered (R04-R08).

# Missing or incomplete coverage
- Actual submission behavior for each empty-field combination; current cases primarily assert `required` attributes.
- Combined invalid username-and-password response consistency, boundary values tied to the documented field constraints, and safe corner-case input behavior.
- Focus order/accessibility and login layout at supported viewport sizes.
- Login-page reload behavior and unauthenticated direct access to a protected route. Existing dashboard verification only covers the expected destination after valid login.

# Proposed scenarios
The scenarios below are additive and avoid repeating existing positive-login, individual invalid-credential, password-toggle, Forgot Password, injection-payload, or reliability cases. Proposed future spec destinations follow the current `tests/functional` and `tests/security` organization. No script is created until approval.

## Test Scenarios

### 1. Additional functional validation and UI scenarios

**Seed:** `tests/security/ITMS_Login_Security.spec.ts`

#### 1.1. Submit with both login fields empty

**File:** `tests/functional/ITMS_Login_Empty_Field_Submission.spec.ts`

**Steps:**
  1. In a fresh browser context on the approved non-production environment, open the login page and confirm both fields are empty.
    - expect: The login page is displayed with both fields empty.
  2. Activate Login without entering either value.
    - expect: Submission is blocked by the required-field validation.
    - expect: The user remains on the login page; no authenticated navigation occurs.
    - expect: Validation is associated with the relevant fields and is perceivable to keyboard and assistive-technology users.

#### 1.2. Submit with username empty and password populated

**File:** `tests/functional/ITMS_Login_Empty_Field_Submission.spec.ts`

**Steps:**
  1. In a fresh browser context on approved non-production, enter a harmless test value in the password field and leave username empty.
    - expect: The username remains empty and the password field remains masked.
  2. Activate Login once.
    - expect: Required validation prevents the authentication request or protected navigation.
    - expect: The username field receives appropriate focus or an accessible validation indication.

#### 1.3. Submit with password empty and username populated

**File:** `tests/functional/ITMS_Login_Empty_Field_Submission.spec.ts`

**Steps:**
  1. In a fresh browser context on approved non-production, enter the pre-approved test username and leave password empty.
    - expect: The password remains empty.
  2. Activate Login once.
    - expect: Required validation prevents the authentication request or protected navigation.
    - expect: The password field receives appropriate focus or an accessible validation indication.

#### 1.4. Combined invalid username and password uses safe generic feedback

**File:** `tests/functional/ITMS_Login_Negative_Combined.spec.ts`

**Steps:**
  1. On an approved non-production environment only, enter a synthetic unregistered username and a synthetic invalid password; submit once. Do not use a production account or repeat the attempt.
    - expect: Authentication is denied and the login page remains visible.
    - expect: The response does not expose whether the username or password alone was incorrect.
    - expect: No protected content or authenticated session is established.
  2. Inspect the visible error and page state without submitting again.
    - expect: Feedback is generic, accessible, and does not reveal account existence or echo unsafe input.
    - expect: No lockout or password-reset flow is triggered.

#### 1.5. Username field documented length boundaries

**File:** `tests/functional/ITMS_Login_Boundaries.spec.ts`

**Steps:**
  1. Review the approved username constraints and determine the documented minimum and maximum lengths. If no limits are documented, stop and record a product requirement clarification.
    - expect: The test uses contract-defined boundaries and makes no assumptions about undocumented limits.
  2. In a fresh non-production context, enter values at the documented minimum and maximum, and one character beyond the maximum; inspect client-side acceptance and field behavior. Do not submit values unless a specifically provisioned fixture account is approved.
    - expect: At-limit values are accepted by the field according to the contract; out-of-range input is rejected or clearly validated according to the contract.
    - expect: No unintended truncation, layout breakage, or unapproved authentication request occurs.

#### 1.6. Password field documented length boundaries

**File:** `tests/functional/ITMS_Login_Boundaries.spec.ts`

**Steps:**
  1. Review the approved password constraints and determine the documented minimum and maximum lengths. If no limits are documented, stop and record a product requirement clarification.
    - expect: The test uses contract-defined boundaries and makes no assumptions about undocumented limits.
  2. In a fresh non-production context, enter synthetic values at the documented minimum and maximum and one character beyond the maximum; inspect the field and validation behavior without submitting them.
    - expect: The field handles each length according to the documented contract, without silent truncation or layout breakage.
    - expect: Password values remain masked; no authentication attempt is sent.

#### 1.7. Whitespace and Unicode input handling without authentication

**File:** `tests/functional/ITMS_Login_Corner_Cases.spec.ts`

**Steps:**
  1. In a fresh non-production context, enter username samples with leading/trailing whitespace and representative Unicode characters; enter a synthetic password with supported Unicode characters. Observe behavior against the documented normalization policy.
    - expect: Input is handled consistently with the documented policy; values are not silently changed unless that policy requires it.
    - expect: The page remains usable, the password is masked, and no credentials are submitted.
  2. Clear the fields and reload the login page.
    - expect: The page returns to a usable initial state without exposing a prior password.

#### 1.8. Keyboard navigation and accessible login validation

**File:** `tests/functional/ITMS_Login_UI_Accessibility.spec.ts`

**Steps:**
  1. Open the login page in a fresh context and navigate using only Tab and Shift+Tab.
    - expect: Focus moves in a logical order through username, password, password visibility control, Login, Forgot Password, and footer links.
    - expect: Every interactive control has a visible focus indicator and an accessible name.
  2. Use keyboard activation on Login with both fields empty.
    - expect: Required validation is announced or otherwise perceivable without requiring a pointer.
    - expect: Focus remains managed on the form and no authentication occurs.

#### 1.9. Login page layout at supported viewport sizes

**File:** `tests/functional/ITMS_Login_UI_Responsive.spec.ts`

**Steps:**
  1. Open the login page at each viewport size supported by the project (desktop and configured mobile/tablet sizes, if applicable).
    - expect: Username, password, visibility toggle, Login, and Forgot Password controls remain visible, usable, and non-overlapping.
    - expect: No horizontal overflow obscures the form or its validation feedback.

#### 1.10. Reload the unauthenticated login page

**File:** `tests/functional/ITMS_Login_Refresh.spec.ts`

**Steps:**
  1. In a fresh browser context, open the login page, enter only a synthetic username and password, and reload before submitting.
    - expect: The login page loads successfully and remains unauthenticated.
    - expect: The password is not restored or exposed after reload; username retention follows the documented policy.
    - expect: No authentication request is issued by the reload.
  2. Use browser Back and Forward while remaining unauthenticated.
    - expect: Navigation does not reveal protected content or create an authenticated session.

### 2. Additional security access-control scenarios

**Seed:** `tests/security/ITMS_Login_Security.spec.ts`

#### 2.1. Direct navigation to protected dashboard without a session

**File:** `tests/security/ITMS_Login_Unauthorized_Access.spec.ts`

**Steps:**
  1. In a fresh browser context on approved non-production, navigate directly to the protected dashboard route identified by the existing page object (`/live-maps-itms`) without authenticating.
    - expect: The unauthenticated user is redirected to the login page or receives the application's documented access-denied response.
    - expect: Protected dashboard content and authenticated session state are not available.
  2. Reload the protected route and inspect the resulting page without entering credentials.
    - expect: The route remains protected after reload; no protected data is rendered or cached for the unauthenticated context.
