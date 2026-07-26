const { getGeneralDashboard, getPatientManagement } = require("../../support/modules/api-get-request")
const { postLogin } = require("../../support/modules/api-post-request")
const ENV = Cypress.env('env') ? ` [${Cypress.env('env').toUpperCase()}]` : ''

describe('Login user - Basic Authentication', () => {
    beforeEach(() => {
        postLogin()
    })
  it(`Login user - Basic Authentication ${ENV} Environment`, () => {
   postLogin()
  })
  it(`should Load General Dashboard successfully ${ENV} Environment`, () => {
   getGeneralDashboard()
  })
  it(`should Load Patient Management successfully ${ENV} Environment`, () => {
   getPatientManagement()
  })
})

