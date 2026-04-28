sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "employees/proyecto/model/formatter"
], function (Controller, formatter) {
  "use strict";

  //  return Controller.extend("employees.proyecto.controller.EmployeeDetails", {
  function onInit() {
    this._bus = sap.ui.getCore().getEventBus();
  };

  function onCreateIncidence() {

    var tableIncidence = this.getView().byId("tableIncidence");
    var newIncience = sap.ui.xmlfragment("employees.proyecto.fragment.NewIncidence", this);
    var incidenceModel = this.getView().getModel("incidenceModel");
    var odata = incidenceModel.getData();
    var index = odata.length;
    odata.push({ index: index + 1 });
    incidenceModel.refresh();
    newIncience.bindElement("incidenceModel>/" + index);
    tableIncidence.addContent(newIncience);

  };

  function onDeleteIncidence(oEvent) {
    var tableIncidence = this.getView().byId("tableIncidence");
    var rowIncidence = oEvent.getSource().getParent().getParent();
    var incidenceModel = this.getView().getModel("incidenceModel");
    var odata = incidenceModel.getData();
    var contextObj = rowIncidence.getBindingContext("incidenceModel");

    odata.splice(contextObj.index - 1, 1);
    for (var i in odata) {
      odata[i].index = parseInt(i) + 1;
    };
    incidenceModel.refresh();
    tableIncidence.removeContent(rowIncidence);

    for (var j in tableIncidence.getContent()) {
      tableIncidence.getContent()[j].bindElement("incidenceModel>/" + j);
    }
  };

  function onSaveIncidence(oEvent) {
    var incidence = oEvent.getSource().getParent().getParent();
    var incidenceRow = incidence.getBindingContext("incidenceModel");
    var temp = incidenceRow.sPath.replace('/', ''); //temporalmente 
    this._bus.publish("incidence", "onSaveIncidence", { incidenceRow: incidenceRow.sPath.replace('/', '') });
  };

  var EmployeeDetails = Controller.extend("employees.proyecto.controller.EmployeeDetails", {});

  EmployeeDetails.prototype.onInit = onInit;
  EmployeeDetails.prototype.onCreateIncidence = onCreateIncidence;
  EmployeeDetails.prototype.onDeleteIncidence = onDeleteIncidence;
  EmployeeDetails.prototype.onSaveIncidence = onSaveIncidence;
  EmployeeDetails.prototype.Formatter = formatter;


  return EmployeeDetails;

}); 