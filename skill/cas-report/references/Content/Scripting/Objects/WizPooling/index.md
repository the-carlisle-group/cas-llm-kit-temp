
# WizPooling

Facilitates pooling of collateral for mortgage-backed securities.

This object provides a graphical method for pooling loans for agency delivery. A pooling is defined by a simple numeric field containing values 0 to N, where N is the number of pools, and 0 represents unpooled or "undeliverable" loans.

The RecordSet property specifies the loans to be pooled.

The ColStats property specifies a column statistics item, used for displaying pooling results in the wizard.

The InitPooling property specifies a list of fields to start off the pooling. The initial pools will be defined by the unique combinations of the fields specified in this property. If not specified, or if empty, the loans will all start out in one pool.

The InitPoolingField property specifies the name of the field that stores (or will store) the initial pooling results. This field will be created if it does not exist. It does not get overwritten unless the "re-initialize pooling" option is selected from the wizard screen.

The PoolingField property specifies the name of the field that stores (or will store) the current pooling results. It is updated every time any change is made to the pooling.

The BalanceField property specifies the name of the field containing the loan balance.

The FieldList property specifies a list of fields to be used for displaying loan-level information in the wizard.

The AllowCombineInitialPools property may be set to 1 or 0, and controls whether or not the user is allowed to combine collateral from different initial pools. It defaults to 0.

The AddConstraint method takes a Partition Summary item as its argument. The Partition Summary acts to constrain the combination of collateral that may appear in a single pool. For example, if loans in California may not be combined with loans from Texas, then the 2-row partition summary:

```
STATE in 'TX'
STATE in 'CA'
```

will ensure it. Loans that fall under no partition may be combined in any manner. Multiple constraints may be added using the AddConstraint method.
