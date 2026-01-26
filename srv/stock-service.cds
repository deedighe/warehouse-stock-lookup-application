using { WHSEPHYSICALSTOCKPRODUCTS as external } from '../srv/external/WHSEPHYSICALSTOCKPRODUCTS';

service StockLookupService {

  

    entity WarehousePhysicalStockProductsExt as projection on external.WarehousePhysicalStockProducts;

}
 