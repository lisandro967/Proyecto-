sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageBox"
], function (Controller, JSONModel, MessageBox) {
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

      this._bus.subscribe("incidence", "onDeleteIncidence", function (channelId, eventId, data) {
        var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();

        this.getView().getModel("incidenceModel").remove("/IncidentsSet(IncidenceId='" + data.IncidenceId +
          "',SapId='" + data.SapId + "',EmployeeId='" + data.EmployeeId + "')", {

          success: function () {
            this.onReadODataIncidence.bind(this)(data.EmployeeId);
            sap.m.MessageToast.show(oResourceBundle.getText("odataDeleteOK"));
          }.bind(this),
          error: function (e) {
            sap.m.MessageToast.show(oResourceBundle.getText("odataDeleteKO"));
          }.bind(this)
        });

      }, this);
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

      this.onReadODataIncidence(this._detailEmployeeView.getBindingContext("odataNorthwind").getObject().EmployeeID);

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

        this.getView().getModel("incidenceModel").create("/IncidentsSet", body, {
          success: function () {
            this.onReadODataIncidence.bind(this)(employeeId);
            MessageBox.success(oResourceBundle.getText("odataSaveOK"));
            //sap.m.MessageToast.show(oResourceBundle.getText("odataSaveOK"));
          }.bind(this),
          error: function (e) {
            sap.m.MessageToast.show(oResourceBundle.getText("odataSaveKO"));
          }.bind(this)
        })
      } else if (incidenceModel[data.incidenceRow].CreationDateX ||
        incidenceModel[data.incidenceRow].ReasonX ||
        incidenceModel[data.incidenceRow].TypeX) {

        var body = {
          CreationDate: incidenceModel[data.incidenceRow].CreationDate,
          CreationDateX: incidenceModel[data.incidenceRow].CreationDateX,
          Type: incidenceModel[data.incidenceRow].Type,
          TypeX: incidenceModel[data.incidenceRow].TypeX,
          Reason: incidenceModel[data.incidenceRow].Reason,
          ReasonX: incidenceModel[data.incidenceRow].ReasonX
        };
        this.getView().getModel("incidenceModel").update("/IncidentsSet(IncidenceId='" + incidenceModel[data.incidenceRow].IncidenceId +
          "',SapId='" + incidenceModel[data.incidenceRow].SapId + "',EmployeeId='" + incidenceModel[data.incidenceRow].EmployeeId + "')", body, {

          success: function () {
            this.onReadODataIncidence.bind(this)(employeeId);
            sap.m.MessageToast.show(oResourceBundle.getText("odataUpdateOK"));
          }.bind(this),
          error: function (e) {
            sap.m.MessageToast.show(oResourceBundle.getText("odataUpdateKO"));
          }.bind(this)
        });
      }


      else {  // Mostramos un mensaje de no hay ningun cambio 

        sap.m.MessageToast.show(oResourceBundle.getText("odataNoChanges"));

      }

    },

    onReadODataIncidence: function (employeeId) {

      this.getView().getModel("incidenceModel").read("/IncidentsSet", {
        filters: [
          new sap.ui.model.Filter("SapId", "EQ", this.getOwnerComponent().SapId),
          new sap.ui.model.Filter("EmployeeId", "EQ", employeeId.toString()),
        ],
        success: function (data) {
          var incidenceModel = this._detailEmployeeView.getModel("incidenceModel");
          incidenceModel.setData(data.results);
          var tableIncidence = this._detailEmployeeView.byId("tableIncidence");
          tableIncidence.removeAllContent();

          for (var incidence in data.results) {
            data.results[incidence]._validateDate = true;
            data.results[incidence].EnabledSave = false;

            var newIncidence = sap.ui.xmlfragment("employees.proyecto.fragment.NewIncidence", this._detailEmployeeView.getController());
            this._detailEmployeeView.addDependent(newIncidence);
            newIncidence.bindElement("incidenceModel>/" + incidence);
            tableIncidence.addContent(newIncidence);
          }
        }.bind(this),
        error: function (e) {

        }
      });

    }
  });
});