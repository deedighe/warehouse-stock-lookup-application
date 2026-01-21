using StockLookupService as service from '../../srv/stock-service';
annotate service.WarehouseStock with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'Product',
                Value : Product,
            },
            {
                $Type : 'UI.DataField',
                Label : 'EWMWarehouse',
                Value : EWMWarehouse,
            },
            {
                $Type : 'UI.DataField',
                Label : 'EWMStockType',
                Value : EWMStockType,
            },
            {
                $Type : 'UI.DataField',
                Label : 'EWMStorageBin',
                Value : EWMStorageBin,
            },
            {
                $Type : 'UI.DataField',
                Label : 'EWMStockQuantityInBaseUnit',
                Value : EWMStockQuantityInBaseUnit,
            },
            {
                $Type : 'UI.DataField',
                Label : 'EWMStockQuantityBaseUnit',
                Value : EWMStockQuantityBaseUnit,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'Product',
            Value : Product,
        },
        {
            $Type : 'UI.DataField',
            Label : 'EWMWarehouse',
            Value : EWMWarehouse,
        },
        {
            $Type : 'UI.DataField',
            Label : 'EWMStockType',
            Value : EWMStockType,
        },
        {
            $Type : 'UI.DataField',
            Label : 'EWMStorageBin',
            Value : EWMStorageBin,
        },
        {
            $Type : 'UI.DataField',
            Label : 'EWMStockQuantityInBaseUnit',
            Value : EWMStockQuantityInBaseUnit,
        },
    ],
);

