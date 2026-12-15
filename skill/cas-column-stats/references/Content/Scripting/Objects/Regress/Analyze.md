# Analyze

The Analyze method will calculate the price given yield or the yield given price of a series of cash flows. In addition it will calculate various other bond measurements including Duration, Convexity, Average Life, Half Life and Risk.

The right argument is either a CashFlow object or a series of cash flows (the result of the Generate method of the CashFlow object). To price a single loan or a pool, first generate the cash flows using the Generate method of the CashFlow object, then apply the Analyze method to the result. To price individual loans; apply the Analyze method directly to the CashFlow object. This will prevent a WSFULL error.

Pricing a Single Cash Flow

CF ← CashFlow.New '' ⍝ Create CashFlow Object
CF.SetPrepaymentRate 'CPR'6 ⍝ Prepayment Rate
DC ← CF.Generate 5.25 ⍝ Amortize 30 yrs @ 5.25%
P ← Pricing.New '' ⍝ New Pricing Object
P.SettlementDate ← 20050101 ⍝ Settlement Date
P.SetYield 5 5.25 5.5 ⍝ Discount Cash Flows
DP ← P.Analyze DC ⍝ Calc Present Value
R ← DP.MakeRecordSet 'PRE' ⍝ Make into Record Set
R ← R.Select '' 'PRICE,YIELD,MODDUR' ⍝ Compare Price, Yield
Pricing a Pool

RS ← RecordSet.New '' ⍝
RS.GetCurrentFile '' ⍝
CF ← CashFlow.New '' ⍝ Create CashFlow Object
CF.RecordSet ← RS ⍝ Input Database
CF.SetPrepaymentRate 'CPR' 18 ⍝ Prepayment Rate
DC ← CF.Generate 'COUPON' 'ORIGBAL' ⍝ Aggregate cash flows
P ← Pricing.New '' ⍝ New Pricing Object
P.SettlementDate ← 20050101 ⍝ Settlement Date
P.SetYield 5 5.25 5.5 ⍝ Discount Cash Flows
DP ← P.Analyze DC ⍝ Price the Pool
R ← DP.MakeRecordSet 'PRE' ⍝ Make into Record Set
R ← R.Select '' 'PRICE,YIELD,MODDUR' ⍝ Compare Price, Yield
Loan Level Pricing

RS ← RecordSet.New '' ⍝
RS.GetCurrentFile '' ⍝
CF ← CashFlow.New '' ⍝ Create CashFlow Object
CF.RecordSet ← RS ⍝ Input Database
CF.SetPrepaymentRate 'CPR' 'CPR' ⍝ Individual Prepayments
CF.SetProp 'Coupon' 'COUPON' ⍝ Set individual
CF.SetProp 'Balance' 'ORIGBAL' ⍝ properties
CF.SetProp 'Periods' 'TERM' ⍝
P ← Pricing.New '' ⍝ New Pricing Object
P.SettlementDate ← 20050101 ⍝ Settlement Date
P.SetYield 'YIELD' ⍝ Discount Cash Flows
DP ← P.Analyze CF ⍝ Price Individual Loans
R ← DP.MakeRecordSet 'PRE' ⍝ Make into Record Set
