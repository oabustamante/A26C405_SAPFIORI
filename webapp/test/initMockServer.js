sap.ui.define([
    "../localService/mockserver",
    "sap/m/MessageBox"
],
/**
 *  
 * @param {typeof sap.m.MessageBox} MessageBox 
 */
(
    mockserver,
    MessageBox
) => {
    "use strict";

    var aMockServers= [];

    // initialize the mock server
    aMockServers.push(mockserver.init());
    Promise.all(aMockServers).catch((oError) => {
        MessageBox.error(oError.message);
    }).finally(() => {
        sap.ui.require(["sap/ui/core/ComponentSupport"]);
    });
});