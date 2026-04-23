/*global QUnit*/

sap.ui.define([
	"employees/proyecto/controller/Main-View.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Main-View Controller");

	QUnit.test("I should test the Main-View controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
