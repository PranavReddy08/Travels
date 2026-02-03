namespace travel;

entity EmployeeTravelRequests {
  key ID          : UUID;
  mail            :String;
  employeeId      : String;
  destination     : String;
  startDate       : Date;
  endDate         : Date;
  purpose         : String;
  estimatedCost   : Decimal(9,2);
  status          : String; // e.g. "Submitted", "Approved", "Rejected"
  createdAt       : Timestamp default $now;
}