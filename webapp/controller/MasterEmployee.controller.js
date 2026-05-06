sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
	"sap/m/MessageToast",
	"sap/m/Table"
],
	/**
	 * 
	 * @param {*} Controller 
	 * @param {*} Filter 
	 * @param {*} FilterOperator 
	 * @param {*} MessageToast 
	 * @param {*} Table 
	 * @returns 
	 */
	function (Controller, Filter, FilterOperator, MessageToast, Table) {
		"use strict";

		function onInit() {
			this._bus = sap.ui.getCore().getEventBus();
		};

		function onFilter() {
			var oJSONCountries = this.getView().getModel("jsonCountries").getData();
			var filters = [];
			// este es para el campo de entrada  Employee Id |_________________|
			if (oJSONCountries.employeeId !== "") {
				filters.push(new Filter("EmployeeID", FilterOperator.EQ, oJSONCountries.employeeId));
			}
			// este sera para la lista   Country |_________________| --> el cual es una lista 
			if (oJSONCountries.countryKey !== "") {
				filters.push(new Filter("Country", FilterOperator.EQ, oJSONCountries.countryKey));
			}
			// actualizar la tabla que se tiene en la interface de usuario como se actualiza con el siguiente codigo 
			var oLlist = this.getView().byId("TableEmployee");
			var oBinding = oLlist.getBinding("items");
			oBinding.filter(filters);
		};

		// Esta funcion permite limpiar el filtro que se hizo ya sea a la 
		// Employee Id |_________________|    or  Country |_________________| |__Filter_| |__Create_Filter_|
		function onClearFilter() {
			var oModel = this.getView().getModel("jsonCountries");
			oModel.setProperty("/employeeId", "");
			oModel.setProperty("/countryKey", "");

		};
		// Nota: se impoerto la libreria sap/m/MessageToast en la parte superior 
		//       para que permita mostrar el mensaje cuando se este navegando por una 
		//       items de la tabla
		function showPostalCode(oEvent) {
			var itemPressed = oEvent.getSource();
			var oContext = itemPressed.getBindingContext("jsonEmployees");
			var objectContext = oContext.getObject();

			//  sap.m.MessageToast.show(objectContext.PostalCode);
			MessageToast.show(objectContext.PostalCode);
		};
		function onShowCity() {
			// Declaramos una variable  de tipo var oJSONModelConfig esta variable vamos a obtener el modelo
			// cual se le asigno el nombre jsonModelConfig
			var oJSONModelConfig = this.getView().getModel("jsonModelConfig")
			// con setProperty vamos 	   
			oJSONModelConfig.setProperty("/visibleCity", true);
			oJSONModelConfig.setProperty("/visibleBtnShowCity", false);
			oJSONModelConfig.setProperty("/visibleBtnHideCity", true);
		};

		function onHideCity() {
			// Declaramos una variable  de tipo var oJSONModelConfig con esta variable vamos a obtener el modelo el cual 
			// se le asigno el nombre jsonModelConfig este sera el identificador 
			var oJSONModelConfig = this.getView().getModel("jsonModelConfig")
			// Estableciendo las propiededes para este modelo con setProperty  y cundo se quiere llegar a la propiedad con la barra / 
			// y el nombre de la propiedad en este caso se trata de visibleCity y con el valor false 	 
			// esto va a permitir que la columna City no se vea    	   
			oJSONModelConfig.setProperty("/visibleCity", false);
			oJSONModelConfig.setProperty("/visibleBtnShowCity", true);
			oJSONModelConfig.setProperty("/visibleBtnHideCity", false);
		};
		// Esta funcion permitira agregar una tabla dimanica cuando el usuario de clic en uno de los registros que se visualiza 
		// en la tabla 
		function showOrders(oEvent) {
			// Get seleCted Controller
			var iconPressed = oEvent.getSource();
			// Context from model 
			// Aqui se debe de remplazar model jsonEmployees  por odataNorthwind	
			//                                                      ↕ 	 
			var oContext = iconPressed.getBindingContext("odataNorthwind");

			if (!this._oDialogoOrders) {
				this._oDialogoOrders = sap.ui.xmlfragment("employees.proyecto.fragment.DialogOrders", this);
				this.getView().addDependent(this._oDialogoOrders);
			};

			//Dialogo binding to the Context to have access to the data of selected  itmes 
			// Aqui se debe de remplazar model jsonEmployees  por odataNorthwind	
			//                                     ↕ 
			this._oDialogoOrders.bindElement("odataNorthwind>" + oContext.getPath());
			this._oDialogoOrders.open();
		};
		// Esta funcion permite hacer el cierre de la ventana del dialogo 
		function onCloseOrders() {
			this._oDialogoOrders.close();
		};
		// Esta funcion permite publicar un evento
		function showEmployee(oEvent) {
			// Aqui se debe de remplazar model jsonEmployees  por odataNorthwind	
			//                                                   ↕ 
			var path = oEvent.getSource().getBindingContext("odataNorthwind").getPath();
			this._bus.publish("flexible", "showEmployee", path);
		};

		function toOrderDetails(oEvent) {
			var orderID = oEvent.getSource().getBindingContext("odataNorthwind").getObject().OrderID;
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("RouteOrderDetails", {
				OrderID: orderID
			});
		};
		// la variable Main nos permitira hacer un Prototypeo de las funciones que estemos creando 
		var Main = Controller.extend("employees.proyecto.controller.MasterEmployee", {});

		//function onValidate() {
		//se declaro estas dos variables 

		//var inputEmployee = this.byId("inputEmployee");  // Le pasamos el identificador en este caso inputEmployee
		//var valueEmployee = inputEmployee.getValue();   // ahora obtenemos su valor mediante inputEmployee.getValue(); 

		//if (valueEmployee.length === 6) {
		//	inputEmployee.setDescription("OK");
		//	this.byId("labelCountry").setVisible(true);
		//	this.byId("slCountry").setVisible(true);
		//} else {
		//	inputEmployee.setDescription("Not OK");
		//	this.byId("labelCountry").setVisible(false);
		//	this.byId("slCountry").setVisible(false);
		//	}
		//	};
		// En este apartado se esta prototipando los funciones
		Main.prototype.onInit = onInit;
		//Main.prototype.onValidate = onValidate;
		Main.prototype.onFilter = onFilter;
		Main.prototype.onClearFilter = onClearFilter;
		Main.prototype.showPostalCode = showPostalCode;
		Main.prototype.onShowCity = onShowCity;
		Main.prototype.onHideCity = onHideCity;
		Main.prototype.showOrders = showOrders;
		Main.prototype.onCloseOrders = onCloseOrders;
		Main.prototype.showEmployee = showEmployee;
		Main.prototype.toOrderDetails = toOrderDetails;
		return Main;
	});