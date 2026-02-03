using travel from '../db/schema';

service TravelRequest {
  @odata.draft.enabled : true
  @(requires:'authenticated-user')
  @restrict:[
    { grant:['READ','UPDATE','DELETE'], to:'Manager' },
    { grant:['CREATE','READ','UPDATE','DELETE'], to:'Employee', where: 'mail = $user.email' }
  ]
  entity EmployeeTravelRequests as projection on travel.EmployeeTravelRequests {
    ID, employeeId, mail, destination, startDate, endDate, purpose, estimatedCost, status, createdAt
  };
}
// annotate TravelRequest with @restrict:[{grant:'*',to:'Employee', where(TravelRequest.mail = $user.id)}];
