sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
], 
/**
 * @param {typeof sap.ui.core.mvc.Controller} Controller
 * @param {typeof sap.m.MessageToast} MessageToast
 */
(Controller, MessageToast) => {

    return Controller.extend("logaligroup.invoices.controller.HelloPanel", {

        onInit: function () {
        },

        onShowHello: function () {
            // read text from i18n model
            var oBundle = this.getView().getModel("i18n").getResourceBundle();
            // read properties from data model
            var sRecipient = this.getView().getModel().getProperty("/recipient/name");
            var sMsg = oBundle.getText("helloMessage", [sRecipient]); // parámetros en i18n {0}
            MessageToast.show(sMsg);
        },

        onOpenDialog: function () {
           this.getOwnerComponent().openHelloDialog();
        }
    });
});