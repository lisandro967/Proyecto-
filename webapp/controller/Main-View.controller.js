sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
	"use strict";

	function onInit() {
		var oJSONModel = new sap.ui.model.json.JSONModel();
		var oView = this.getView();
		var i18nBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
		//	var i18nBundle = oView.getModel("i18n").getResourceBundle();
		// var oJSON = {
		// 	employeeId: "123456",
		// 	countryKey: "UK",
		// 	listContry: [
		// 		{
		// 			key: "US",
		// 			text: i18nBundle.getText("countryUS")
		// 		},
		// 		{
		// 			key: "UK",
		// 			text: i18nBundle.getText("countryUK")
		// 		},
		// 		{
		// 			key: "ES",
		// 			text: i18nBundle.getText("countryES")
		// 		}
		// 	],
		// 	"Employees": [
		// 		{
		// 			"EmployeeID": "1",
		// 			"LastName": "Garcia Lopez",
		// 			"FirstName": "Maria",
		// 			"Country": "Spain",
		// 			"City": "Madrid",
		// 			"PostalCode": "28021",
		// 			"Orders": [
		// 				{
		// 					"OrderID": "208",
		// 					"Freight": "65",
		// 					"ShipAddress": "calle Alcala"
		// 				},
		// 				{
		// 					"OrderID": "2096",
		// 					"Freight": "21",
		// 					"ShipAddress": "calle Mayor"
		// 				}
		// 			]
		// 		}
		// 	]

		// };
		//oJSONModel.setData(oJSON);
		oJSONModel.loadData("../localService/mockdata/Employees.json");
		oView.setModel(oJSONModel);
	};

	function onFilter() {
		var oJSON = this.getView().getModel().getData();
		var filters = [];
		// este es para el campo de entrada  Employee Id |_________________|
		if (oJSON.employeeId !== "") {
			filters.push(new Filter("EmployeeID", FilterOperator.EQ, oJSON.employeeId));
		}
		// este sera para la lista   Country |_________________| --> el cual es una lista 
		if (oJSON.countryKey !== "") {
			filters.push(new Filter("Country", FilterOperator.EQ, oJSON.countryKey));
		}
		// actualizar la tabla que se tiene en la interface de usuario como se actualiza con el siguiente codigo 
		var oLlist = this.getView().byId("TableEmployee");
		var oBinding = oLlist.getBinding("items");
		oBinding.filter(filters);
	};
    // Esta funcion permite limpiar el filtro que se hizo ya sea a la 
	// Employee Id |_________________|    or  Country |_________________| |__Filter_| |__Create_Filter_|
	function onClearFilter() {
		var oModel = this.getView().getModel();
		oModel.setProperty("/employeeId", "");
		oModel.setProperty("/countryKey", "");

	}
    // la variable Main nos permitira hacer un Prototypeo de las funciones que estemos creando 
	var Main = Controller.extend("employees.proyecto.controller.Main-View", {});

	function onValidate() {
		//se declaro estas dos variables 

		var inputEmployee = this.byId("inputEmployee");  // Le pasamos el identificador en este caso inputEmployee
		var valueEmployee = inputEmployee.getValue();   // ahora obtenemos su valor mediante inputEmployee.getValue(); 

		if (valueEmployee.length === 6) {
			inputEmployee.setDescription("OK");
			this.byId("labelCountry").setVisible(true);
			this.byId("slCountry").setVisible(true);
		} else {
			inputEmployee.setDescription("Not OK");
			this.byId("labelCountry").setVisible(false);
			this.byId("slCountry").setVisible(false);
		}
	};
	// En este apartado se esta prototipando los funciones
	Main.prototype.onInit = onInit;
	Main.prototype.onValidate = onValidate;
	Main.prototype.onFilter = onFilter;
	Main.prototype.onClearFilter = onClearFilter;
	return Main;
});