service StockLookupService {

entity WarehouseStock {
key Product : String;
EWMWarehouse : String;
EWMStockType : String;
EWMStorageBin : String;
EWMStockQuantityInBaseUnit : Decimal(15,3);
EWMStockQuantityBaseUnit : String;
}

}