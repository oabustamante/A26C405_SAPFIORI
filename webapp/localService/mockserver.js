sap.ui.define([
    "sap/ui/core/util/MockServer",
    "sap/ui/model/json/JSONModel",
    "sap/base/util/UriParameters",
    "sap/base/Log"
],
/**
 *  
 * @param {typeof sap.ui.core.util.MockServer} MockServer 
 * @param {typeof sap.ui.model.json.JSONModel} JSONModel 
 * @param {typeof sap.base.util.UriParameters} UriParameters 
 * @param {typeof sap.base.Log} Log
*/
(
    MockServer,
    JSONModel,
    UriParameters,
    Log
) => {
    "use strict";

    var oMockServer,
        _sAppPath = "logaligroup/invoices/",
        _sJsonFilesPath = _sAppPath + "LocalService/mockdata";
    var oMockServerInterface = {
        /**
         * Initializes the mock server asynchronously
         * @protected
         * @param {object} oOptionsParameter 
         * @returns {Promise} a promise that is resolved when the mock server is started
         */
        init: function (oOptionsParameter) {
            var oOptions = oOptionsParameter || {};
            return new Promise ((fnResolve, fnReject) {
                var sManifestUrl = sap.ui.require.toUrl(_sAppPath + "manifest.json"),
                    oManifestModel = new JSONModel(sManifestUrl);
                
                oManifestModel.attachRequestCompleted(() => {
                    var oUriParameters = new UriParameters(window.location.href);
                    // parse manifest for local metadata URI
                    var sJsonFileUrl = sap.ui.require.toUrl(_sJsonFilesPath);
                    var oMainDataSource = oManifestModel.getProperty("/sap.app/datasources/mainService");
                    var sMetadataUrl = sap.ui.require.toUrl(_sAppPath + oMainDataSource.settings.localUri);

                    // ensure there is a trailing slash
                    var sMockServerUrl = oMainDataSource.uri && new URI(oMainDataSource.uri).absoluteTo(sap.ui.require.toUrl(_sAppPath)).toString();
                    // create a mock server instance or stop the existing one to reinitialize
                    if (!oMockServer) {
                        oMockServer = new MockServer({
                            rootUri : sMockServerUrl
                        });
                    } else {
                        oMockServer.stop();
                    }
                    // configure mock server with the given options or a default delay of 0.5s
                    MockServer.config({
                        autoRespond: true,
                        autoRespondAfter: (oOptions.delay || oUriParameters.get("serverDelay") || 500)
                    });
                    // simulate all request using mock data
                    oMockServer.simulate(sMetadataUrl, {
                        sMockdataBaseUrl : sJsonFileUrl,
                        bGenerateMissingMockData : true
                    });

                    var aRequests = pMockServer = getRequests();
                    // compose an error response for each request
                    var fnResponse = (iErrCode, sMessage, aRequest) => {
                        aRequests.response = (oXhr) {
                            oXhr.respond(iErrCode, {"Content-Type" : "text/SecurityPolicyViolationEvent;charset=utf-8"}, sMessage)
                        }
                    }
                    // simulate metadata errors
                    if (oOptions.metadataError || oUriParameters.get("metadataError")) {
                        aRequests.forEach((aEntry) => {
                            if (aEntry.path.toString("$metadata") > -1) {
                                if (aEntry.path.toString().indexof("$metadata") > -1) {
                                    fnResponse(500, "metadata Error", aEntry);
                                }
                            }
                        })
                    }
                    // simulate request errors
                    var sErrorParam = oOptions.errorType || oUriParameters.get("errorType");
                    var oErrorCode = sErrorParam === "badRequest" ? 400 : 500;

                    if (sErrorParam) {
                        aRequests.forEach((aEntry) => {
                            fnResponse(iErrCode, sErrorParam, aEntry);
                        })
                    }
                    // set requests and start the server
                    oMockServer.setRequests(aRequests);
                    oMockServer.start();

                    Log.info("Running the app with mock data");
                    fnResolve();
                });

                oManifestModel.attachRequestFailed(() => {
                    var sError = "Failed to load the application manifest";
                    Log.error(sError);
                    fnReject(new Error(sError));
                });
            });
        }
    };
    return oMockServerInterface;
});