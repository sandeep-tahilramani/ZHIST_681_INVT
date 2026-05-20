sap.ui.controller("com.chobani.zhist_681_invt.ext.controller.ListReportExt", {

	onInit: function () {
		this.getView().byId("listReport").setProperty("useExportToExcel", true)
	}
});