# Rowform — Excel data extractor

A browser-based React app for selecting rows from an Excel or CSV spreadsheet and creating one formatted inspection report workbook per row. All spreadsheet parsing and export happen in your browser.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`.

## Use the extractor

1. Choose an `.xlsx`, `.xls`, `.xlsm`, `.xlsb`, or `.csv` file (up to 20 MB). The first worksheet is used.
2. Select the rows you want. Search filters the preview, use the page-size menu and previous/next buttons to browse every matching row, and select the current page with the header checkbox.
3. Open **Report mapping** to match your source columns to the report template. Matching field names are selected automatically; unmapped fields are left blank. Use **Add field** under **Loop details** to add a custom report item, then map it to its spreadsheet column. Custom fields are included in every exported report and can be removed from the mapping panel.
4. In **Source rows**, click a loop to expand its editor directly beneath that row. Enter the loop's total number of location sheets, then add observations to each sheet. Each observation automatically adds its matching recommendation; observations without a recommendation leave that cell blank. In the report, each group is labeled “Sht. No. X of Y” and numbered once, with continuation rows left blank. If no reference observations are added, the mapped source observation and recommendation are used as before.
5. Choose **Export selected**. The download contains an individual `.xlsx` report for every selected row, packaged in a ZIP file.

The report uses the supplied example layout: loop details at the top and a findings table for location, observations, and recommendations.
