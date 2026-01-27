sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"warehousestocklookup/warehousestocklookup/test/integration/pages/WarehouseStockList",
	"warehousestocklookup/warehousestocklookup/test/integration/pages/WarehouseStockObjectPage"
], function (JourneyRunner, WarehouseStockList, WarehouseStockObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('warehousestocklookup/warehousestocklookup') + '/test/flp.html#app-preview',
        pages: {
			onTheWarehouseStockList: WarehouseStockList,
			onTheWarehouseStockObjectPage: WarehouseStockObjectPage
        },
        async: true
    });

    return runner;
});

