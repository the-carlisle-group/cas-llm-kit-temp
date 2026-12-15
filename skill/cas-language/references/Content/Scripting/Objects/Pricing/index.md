
# Pricing

The pricing object obtains pricing information from a series of cash flows.

The pricing object takes a series of Cash Flows and calculates Price, Yield and other measurements to describe the Cash Flows.

The Analyze method produces various Bond measurements such as Price, Yield, Modified and Macaulay Duration, Average Life and Half Life.

If IgnoreNegativeFlows is set to 1, all negative cash flows will be set to 0. This will eliminate the problem of multiple solutions to the SetYield method.

The BlockSize property should be used in conjunction with large RecordSets. This is the number of Records to be processed at one time. If a WS Full condition is generated, set the BlockSize property to a smaller number.

Present Value Calculation

CF ← CashFlow.New '' ⍝ Create CashFlow Object
CF.SetPrepaymentRate 'SMM'(0 0 0) ⍝ No prepayments
DC ← CF.Generate 5.25 ⍝ Amortize 30 yrs @ 5.25%
P ← Pricing.New '' ⍝ New Pricing Object
P.SettlementDate ← 20050101 ⍝ Settlement Date
P.SetYield 5 5.25 5.5 ⍝ Discount Cash Flows
DP ← P.Analyze DC ⍝ Calc Present Value
R ← DP.MakeRecordSet 'PRE' ⍝ Make into Record Set
R ← R.Select '' 'PRICE,YIELD,MODDUR' ⍝ Compare Price, Yield
R.Show '' ⍝ Display Results
