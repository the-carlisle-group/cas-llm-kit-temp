# CashFlow Model

Generates and analyzes cash flow projections for a financial instrument, computing values such as price, yield, duration, convexity and average life.

### Example
Single loan with DefaultRateScenario curve

```   
 cf←CarlisleGroup_CashFlows.New 'c:\temp\license.json'
 cf.SetProperty 'Rate' 5.625   
 cf.SetProperty 'Balance' 209600   
 cf.SetProperty 'Term' 360   
 cf.SetProperty 'StatedPrice' 100   
 cf.SetProperty 'StatedYield' 4.25   
 ⍝input←Collection.New NumericList.New 0 4 6   
 cf.SetProperty 'DefaultRateScenario' 2.1   
 cf.SetProperty 'PrepaymentRateScenario' 12.8     
 cf.SetProperty 'LossSeverityScenario' 30   
 ⍝cf.SetProperty 'RecoveryPeriods' 12   
 cf.Execute ''   
 CFDT←cf.GetCashFlowDetails 0   
 CFDT.Show ''   
 rs←cf.GetRecordSet ''   
 rs.Show ''  
```
