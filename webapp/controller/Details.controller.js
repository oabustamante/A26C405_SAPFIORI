sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/ui/core/UIComponent"
], 
/**
 * @param {typeof sap.ui.core.mvc.Controller} Controller
 * @param {typeof sap.ui.core.routing.History} History
 * @param {typeof sap.ui.core.UIComponent} UIComponent
 */
(Controller, History, UIComponent) => {
    "use strict";

    return Controller.extend("logaligroup.invoices.controller.Details", {

        onInit: function () {
            const oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            // En que momento de la aplicación se vá a invocar esta ruta
            oRouter.getRoute("Details").attachPatternMatched(this._onObjectMatch, this);
        },

        _onObjectMatch : function (oEvent) {
            this.getView().bindElement({
                path: "/" + window.decodeURIComponent(oEvent.getParameter("arguments").invoicePath),
                model: "northwind"
            });
        },

        onNavBack: function () {
            const oHistory = History.getInstance();
            const sPreviousHash = oHistory.getPreviousHash();
            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                const oRouter = UIComponent.getRouterFor(this);
                oRouter.navTo("RouteMainView", {}, true);
            }
        }
    });
});