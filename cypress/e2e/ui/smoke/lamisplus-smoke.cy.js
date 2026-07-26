import {
  login,
  invalidEmail,
  emptyEmailError,
  emptyPasswordError,
  bothFieldsEmptyError,
  invalidCredentialsError,
  wrongPasswordError,
  wrongEmailError,
  caseSensitiveEmail,
  leadingTrailingSpacesEmail,
  leadingTrailingSpacesPassword,
  multipleRapidLoginAttempts,
  forgotPasswordLink,
  rememberUserSession,
  redirectToIntendedPage,
  networkErrorHandling,
  serverErrorHandling,
  clearErrorMessagesOnTyping,
  maintainFormStateOnRefresh,
  longEmailInput,
  longPasswordInput,
  specialCharactersPassword,
  unicodeCharactersEmail,
  backForwardNavigation,
  multipleBrowserTabs,
  slowNetworkConditions,
  validatePasswordStrength,
  concurrentLoginAttempts,
  browserAutofill,
  formSubmissionViaEnterKey,
  preventFormSubmissionDuringLoading,
} from "../../../support/modules/login";
import { patientRegistration } from "../../../support/modules/patient-flow";


const loginScenarios = [
  { name: `should login successfully with valid credentials ${ENV} Environment`, run: login },
  { name: `should show invalid email error ${ENV} Environment`, run: invalidEmail },
  { name: `should show email required error ${ENV} Environment`, run: emptyEmailError },
  { name: `should show password required error ${ENV} Environment`, run: emptyPasswordError },
  { name: `should show both required field errors ${ENV} Environment`, run: bothFieldsEmptyError },
  { name: `should show invalid credentials error ${ENV} Environment`, run: invalidCredentialsError },
  { name: `should show wrong password error ${ENV} Environment`, run: wrongPasswordError },
  { name: `should show wrong email error ${ENV} Environment`, run: wrongEmailError },
  { name: ` should handle case-sensitive email input ${ENV} Environment`, run: caseSensitiveEmail },
  { name: `should handle leading/trailing spaces in email ${ENV} Environment`, run: leadingTrailingSpacesEmail },
  { name: `should fail with leading/trailing spaces in password ${ENV} Environment`, run: leadingTrailingSpacesPassword },
  { name: `should limit multiple rapid login attempts ${ENV} Environment`, run: multipleRapidLoginAttempts },
  { name: `should navigate to forgot password page ${ENV} Environment`, run: forgotPasswordLink },
  { name: `should remember user session after reload ${ENV} Environment`, run: rememberUserSession },
  { name: `should redirect to intended page after login ${ENV} Environment`, run: redirectToIntendedPage },
  { name: `should handle network errors ${ENV} Environment`, run: networkErrorHandling },
  { name: `should handle server errors ${ENV} Environment`, run: serverErrorHandling },
  { name: `should clear error message on typing ${ENV} Environment`, run: clearErrorMessagesOnTyping },
  { name: `should maintain form state on refresh ${ENV} Environment`, run: maintainFormStateOnRefresh },
  { name: `should accept long email input ${ENV} Environment`, run: longEmailInput },
  { name: `should accept long password input ${ENV} Environment`, run: longPasswordInput },
  { name: `should handle special characters in password ${ENV} Environment`, run: specialCharactersPassword },
  { name: `should handle unicode characters in email ${ENV} Environment`, run: unicodeCharactersEmail },
  { name: `should handle browser back/forward navigation ${ENV} Environment`, run: backForwardNavigation },
  { name: `should handle multiple browser tabs ${ENV} Environment`, run: multipleBrowserTabs },
  { name: `should handle slow network conditions ${ENV} Environment`, run: slowNetworkConditions },
  { name: `should validate weak password handling ${ENV} Environment`, run: validatePasswordStrength },
  { name: `should handle concurrent login attempts ${ENV} Environment`, run: concurrentLoginAttempts },
  { name: `should support browser autofill ${ENV} Environment`, run: browserAutofill },
  { name: `should submit login form with enter key ${ENV} Environment`, run: formSubmissionViaEnterKey },
  { name: `should prevent form submit during loading ${ENV} Environment`, run: preventFormSubmissionDuringLoading },
];

describe("Login Scenarios", () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit("/login");
  });

  loginScenarios.forEach(({ name, run }) => {
    it(name, () => {
      run();
    });
  });
});

describe("Patient Registration", () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    login();
  });
  it(`should register a patient successfully with valid details ${ENV} Environment`, () => {
    patientRegistration();
  });
});


