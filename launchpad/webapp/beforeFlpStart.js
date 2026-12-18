sap.ui.define([
	"mycompany/myapp/MyWorklistApp/localService/mockserver",
	"sap/ui/demo/bulletinboard/localService/mockserver"
], function (ManageProductsMockServer, BulletinBoardMockServer) {
	"use strict";

	return {
		execute: function () {
			return Promise.all([
				ManageProductsMockServer.init(),
				BulletinBoardMockServer.init()
			]);
		}
	};
});