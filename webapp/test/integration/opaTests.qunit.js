/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["employees/proyecto/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
