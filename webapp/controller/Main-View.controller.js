sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
	"use strict";

	return Controller.extend("employees.proyecto.controller.Main-View", {


		onInit() {
			var oJSONModel = new sap.ui.model.json.JSONModel();
			var oJSONModel = new JSONModel();
			var oView = this.getView();
			var i18nBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
			var oJSON = {
				employeeId: "123456",
				countryKey: "UK",
				listContry: [
					{
						key: "US",
						text: i18nBundle.getText("countryUS")
					},
					{
						key: "UK",
						text: i18nBundle.getText("countryUK")
					},
					{
						key: "ES",
						text: i18nBundle.getText("countryES")
					}
				]

			};

			oJSONModel.setData(oJSON);
			// Si index.html está en la raíz de webapp:
			//oJSONModel.loadData("./localService/mockdata/Employees.json", false);
			//var sPath = sap.ui.require.toUrl("proyecto/localService/mockdata/Employees.json");
			//oJSONModel.loadData(sPath, false);
			//oJSONModel.loadData("/home/user/projects/proyecto/webapp/localService/mockdata/Employees.json", false);
			oView.setModel(oJSONModel);



			this.onValidate();
		},

		onValidate: function () {
			// se declaro estas dos variables 

			var inputEmployee = this.byId("inputEmployee");  // Le pasamos el identificador en este caso inputEmployee
			var valueEmployee = inputEmployee.getValue();   // ahora obtenemos su valor mediante inputEmployee.getValue(); 

			if (valueEmployee.length === 6) {
				//inputEmployee.setDescription("OK");
				this.byId("labelCountry").setVisible(true);
				this.byId("slCountry").setVisible(true);
			} else {
				inputEmployee.setDescription("Not OK");
				this.byId("labelCountry").setVisible(false);
				this.byId("slCountry").setVisible(false);
			}


		}
	});
});