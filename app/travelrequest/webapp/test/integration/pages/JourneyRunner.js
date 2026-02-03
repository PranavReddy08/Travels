sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"travelrequest/test/integration/pages/EmployeeTravelRequestsList",
	"travelrequest/test/integration/pages/EmployeeTravelRequestsObjectPage"
], function (JourneyRunner, EmployeeTravelRequestsList, EmployeeTravelRequestsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('travelrequest') + '/test/flp.html#app-preview',
        pages: {
			onTheEmployeeTravelRequestsList: EmployeeTravelRequestsList,
			onTheEmployeeTravelRequestsObjectPage: EmployeeTravelRequestsObjectPage
        },
        async: true
    });

    return runner;
});

