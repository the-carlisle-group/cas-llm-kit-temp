# CAS Expression Builder

## What is it?

The Expression Builder in CAS is a tool for writing expressions. Most CAS expressions are a combination of an UPPERCASE FIELDNAME and a lowercase function, and the *Expression Builder* displays the fields and functions to choose from. You can also test the expressions to see if they give the results you are expecting.

![](../../images/expression-builder-january-2026-fig-1.png)

Figure 1

## How do I get there?

The Expression Builder can be launched anywhere in CAS in which a calculation or a selection statement (query) can be written by pressing F3 on the keyboard or by right-clicking and selecting *Editor*.

## How do I use it?

The white area is where you can write an expression. Autocomplete works here for all CAS fields and functions. All fields in your current CAS file are listed on the bottom left. If you select a field and click "Field Details," it will show you some data on the right half of the window so you know some of the ranges and values you will be working with.

![](../../images/expression-builder-january-2026-fig-2.png)

Figure 2

## There are 3 types of CAS Expressions

### 1. Summary Expressions

These result in one number or value which summarizes a column or several columns.

For example, the function "nzwa" returns the Non-Zero Weighted Average as seen below. The Results window shows the first *n* records (determined by the *Display Record Count* property). Summary functions are used on the *Column Stats* or *Summary Stats* tabs of reports.

![](../../images/expression-builder-january-2026-fig-3.png)

Figure 3

### 2. Selection Statements

These are Boolean expressions that create a 1 or 0 (true/false) result for every record and are used to query data. Selection Statements are used where noted, and flag a subset of data in Partitions, Edit Sets and Selection Criteria.

![](../../images/expression-builder-january-2026-fig-4.png)

Figure 4

### 3. Record Level Expressions

These create a new field or overwrite existing fields, and thus create a result for every record. These are typically used within a Calculation Set.

![](../../images/expression-builder-january-2026-fig-5.png)

Figure 5
