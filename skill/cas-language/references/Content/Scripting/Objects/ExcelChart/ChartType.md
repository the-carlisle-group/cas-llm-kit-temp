# ChartType
Set Excel chart type by name description or Excel chart constant value.

### Syntax
`ExcelChart.ChartType ← name`

### Argument
name - CharString

Original Inputs:

> Description Name|Constant Value
> --|--
>3D Area|xl3DArea
>3D Bar|xl3DBarClustered
>3D Column|xl3DColumnClustered
>3D Line|xl3DLine
>3D Pie|xl3DPie
>3D Pie (Exploded)|xl3DPieExploded
>Area|xlArea
>Bar|xlBarClustered
>Column|xlColumnClustered
>Line|xlLine
>Pie|xlPie
>Radar|xlRadar

New Inputs:

> Description Name|Constant Value
> --|--
>3D Stacked Area|xl3DAreaStacked
>100% Stacked Area|xl3DAreaStacked100
>3D Stacked Bar|xl3DBarStacked
>3D 100% Stacked Bar|xl3DBarStacked100
>3D Column|xl3DColumn
>3D Stacked Column|xl3DColumnStacked
>3D 100% Stacked Column|xl3DColumnStacked100
>Stacked Area|xlAreaStacked
>100% Stacked Area|xlAreaStacked100
>Bar of Pie|xlBarOfPie
>Stacked Bar|xlBarStacked
>100% Stacked Bar|xlBarStacked100
>Bubble|xlBubble
>Bubble with 3D effects|xlBubble3DEffect
>Stacked Column|xlColumnStacked
>100% Stacked Column|xlColumnStacked100
>Clustered Cone Bar|xlConeBarClustered
>Stacked Cone Bar|xlConeBarStacked
>100% Stacked Cone Bar|xlConeBarStacked100
>3D Cone Column|xlConeCol
>Clustered Cone Column|xlConeColClustered
>Stacked Cone Column|xlConeColStacked
>100% Stacked Cone Column|xlConeColStacked100
>Clustered Cylinder Bar|xlCylinderBarClustered
>Stacked Cylinder Bar|xlCylinderBarStacked
>100% Stacked Cylinder Bar|xlCylinderBarStacked100
>3D Cylinder Column|xlCylinderCol
>Clustered Cone Column|xlCylinderColClustered
>Stacked Cone Column|xlCylinderColStacked
>100% Stacked Cylinder Column|xlCylinderColStacked100
>Doughnut|xlDoughnut
>Exploded Doughnut|xlDoughnutExploded
>Line with Markers|xlLineMarkers
>Stacked Line with Markers|xlLineMarkersStacked
>100% Stacked Line with Markers|xlLineMarkersStacked100
>Stacked Line|xlLineStacked
>100% Stacked Line|xlLineStacked100
>Exploded Pie|xlPieExploded
>Pie of Pie|xlPieOfPie
>Clustered Pyramid Bar|xlPyramidBarClustered
>Stacked Pyramid Bar|xlPyramidBarStacked
>100% Stacked Pyramid Bar|xlPyramidBarStacked100
>3D Pyramid Column|xlPyramidCol
>Clustered Pyramid Column|xlPyramidColClustered
>Stacked Pyramid Column|xlPyramidColStacked
>100% Stacked Pyramid Column|xlPyramidColStacked100
>Filled Radar|xlRadarFilled
>Radar with Data Markers|xlRadarMarkers
>Scatter|xlXYScatter
>Scatter with Lines|xlXYScatterLines
>Scatter with Lines and No Data Markers|xlXYScatterLinesNoMarkers
>Scatter with Smoothed Lines|xlXYScatterSmooth
>Scatter with Smoothed Lines and No Data Markers|xlXYScatterSmoothNoMarkers



### Result
N/A

### Example

```
XL ← ExcelFile.New '' 
C ← ExcelChart.New XL 
C.Placement ← CharString.New 'New' 
C.ChartName ← CharString.New 'Some Name' 
C.ChartType ← 'Pie' 
C.RecordSet ← FR 
C.LabelsFieldName ← CharString.New 'STATE' 
C.SeriesFieldNames ← StringList.New 'COUNT' 
C.SeriesNames ← StringList.New 'Count'
C.Execute '' 
XL.Show '' 
```
