using { WHSEPHYSICALSTOCKPRODUCTS as external } from './external/WHSEPHYSICALSTOCKPRODUCTS';

service StockLookupService {

  

    entity WarehousePhysicalStockProductsExt as projection on external.WarehousePhysicalStockProducts;

}
 