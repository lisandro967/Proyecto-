sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
  "use strict";

  return Controller.extend("employees.proyecto.controller.Main", {
    onBeforeRendering: function () {
      this._detailEmployeeView = this.getView().byId("detailEmployeeView");
    },
    onInit: function () {
      var oView = this.getView();
      // Nota: se comnto la siguiente linea por que no estaba obteniendo desde la vista oView los datos del fichero i18n.properties 
      //var i18nBundle = oView.getModel("i18n").getResourceBundle();
      //var i18nBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
      // Para que lea el modelo del fichero Employees.json
      // @ts-ignore
      var oJSONModelEmpl = new JSONModel();
      oJSONModelEmpl.loadData("../localService/mockdata/Employees.json", false);
      // Se le pasa el al modelo oJSONModelEmpl y su nombre "jsonEmployees" para que lo reconosca el sistema ya que se tiene 
      // dos modelos hasta el momento 
      oView.setModel(oJSONModelEmpl, "jsonEmployees");
      //	oView.setModel(oJSONModel);
      // Para que lea el modelo del fichero Countries.json
      var oJSONModelCountries = new JSONModel();
      oJSONModelCountries.loadData("../localService/mockdata/Countries.json", false);
      // Se le pasa el al modelo oJSONModelCountries y su nombre "jsonCountries" para que lo reconosca el sistema ya que se tiene 
      // dos modelos hasta el momento 
      oView.setModel(oJSONModelCountries, "jsonCountries");
      // Para que lea el modelo del fichero Layout.json
      var oJSONModelLayout = new JSONModel();
      oJSONModelLayout.loadData("../localService/mockdata/Layout.json", false);
      // Se le pasa el al modelo oJSONModelCountries y su nombre "jsonLayout" para que lo reconosca el sistema ya que se tiene 
      // dos modelos hasta el molento 		
      oView.setModel(oJSONModelLayout, "jsonLayout");

      var oJSONModelConfig = new JSONModel({
        visibleID: true,
        visibleName: true,
        visibleCountry: true,
        visibleCity: false,
        visibleBtnShowCity: true,
        visibleBtnHideCity: false
      });
      //  se lo pasamos al modelo  		
      oView.setModel(oJSONModelConfig, "jsonModelConfig");

      // Esta instancia permite obtener le bus de los eventos
      this._bus = sap.ui.getCore().getEventBus();
      // Permite hacer la subscripcion del evento que se publico  mediente la siguiente instruccion
      //this._bus.publish("flexible","showEmployee",path);
      this._bus.subscribe("flexible", "showEmployee", this.showEmployeeDetails, this);
      this._bus.subscribe("incidence", "onSaveIncidence", this.onSaveOdataIncidence, this);
    },

    showEmployeeDetails: function (category, nameEvent, path) {
      var detailView = this.getView().byId("detailEmployeeView");
      //--- Aqui se debe de remplazar el modelo "jsonEmployees por odataNorthwind
      detailView.bindElement("odataNorthwind>" + path);
      this.getView().getModel("jsonLayout").setProperty("/ActiveKey", "TwoColumnsMidExpanded");

      //Creamos la instancia incidenceModel a esta intancia con punto .JSONModel([]) le pasamos un array vacio.
      var incidenceModel = new sap.ui.model.json.JSONModel([]);
      //utlizamos la misma variable detailView y con .setModel() le pasamos la instancia incidenceModel y un identificador 'incidenceModel'
      detailView.setModel(incidenceModel, "incidenceModel");
      //con el siguiente fragmento vamos a limpiar todo 
      detailView.byId("tableIncidence").removeAllContent();

    },

    onSaveOdataIncidence: function (channelId, eventId, data) {

      var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();
      var employeeId = this._detailEmployeeView.getBindingContext("odataNorthwind").getObject().EmployeeID;
      var incidenceModel = this._detailEmployeeView.getModel("incidenceModel").getData();

      if (typeof incidenceModel[data.incidenceRow].IncidenceId == 'undefined') {
        var body = {
          SapId: this.getOwnerComponent().SapId,
          EmployeeId: employeeId.toString(),
          CreationDate: incidenceModel[data.incidenceRow].CreationDate,
          Type: incidenceModel[data.incidenceRow].Type,
          Reason: incidenceModel[data.incidenceRow].Reason
        };

        this.getView().getModel("incidenceModel").create("/IncidentsSet",body,{
         success: function (){
          sap.m.MessageToast.show(oResourceBundle.getText("odataSaveOK"));
         }.bind(this),
         error: function (e){
          sap.m.MessageToast.show(oResourceBundle.getText("odataSaveKO"));
         }.bind(this) 
        })
      } else {  // Mostramos un mensaje de no hay ningun cambio 

        sap.m.MessageToast.show(oResourceBundle.getText("odataNoChanges"));

      }

    }
  });
});