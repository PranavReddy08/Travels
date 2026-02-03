const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
  const { EmployeeTravelRequests } = this.entities;

  this.on('READ', EmployeeTravelRequests, async (req) => {
    // req.user gives you the current authenticated user
    console.log('Current user ID:', req.user.id);
    console.log('User roles:', req.user.roles);

    // You can also return something if you want to expose it
    return await SELECT.from(EmployeeTravelRequests);
  });
});