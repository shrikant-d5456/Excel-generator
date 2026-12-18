import { Fragment, useMemo, useRef, useState } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  FileSpreadsheet,
  FileUp,
  Files,
  FolderOpen,
  Info,
  Plus,
  Search,
  Settings2,
  Sheet,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

const REPORT_FIELDS = [
  { key: "unit", label: "Unit", aliases: ["unit", "unit name"] },
  { key: "loop", label: "Loop no", aliases: ["loop no", "loop number", "loop"] },
  {
    key: "description",
    label: "Loop Description",
    aliases: ["loop description", "description"],
  },
  {
    key: "temperature",
    label: "Operating temp (°C)",
    aliases: [
      "operating temp (°c)",
      "operating temp",
      "operating temperature (°c)",
      "operating temperature",
      "temperature",
    ],
  },
  {
    key: "pressure",
    label: "Operating Pressure (KG/CM²)",
    aliases: ["operating pressure (kg/cm²)", "operating pressure", "pressure"],
  },
  { key: "ca", label: "C.A", aliases: ["c.a", "ca", "corrosion allowance"] },
  { key: "spec", label: "Spec", aliases: ["spec", "specification"] },
  {
    key: "insulation",
    label: "Insulated/Bare",
    aliases: ["insulated/bare", "insulated", "insulation"],
  },
  { key: "service", label: "Service", aliases: ["service"] },
];

const ISSUE_FIELDS = [
  { key: "location", label: "Location", aliases: ["location", "line location"] },
  {
    key: "observations",
    label: "Observations",
    aliases: ["observations", "observation", "finding", "findings"],
  },
  {
    key: "recommendations",
    label: "Recommendations",
    aliases: ["recommendations", "recommendation", "action"],
  },
];

const SAMPLE_HEADERS = [
  "Unit",
  "Loop no",
  "Loop Description",
  "Operating temp (°C)",
  "Operating Pressure (KG/CM²)",
  "C.A",
  "Spec",
  "Insulated/Bare",
  "Service",
  "Location",
  "Observations",
  "Recommendations",
];

const SAMPLE_ROWS = [
  [
    "FR NVPS",
    "56A",
    "VGO from P-1012A/B d/c flange to blending by passing D-1014 coalescer including recycle line upto drum flange",
    "45",
    "12",
    "3mm",
    "A9A-A75A",
    "BARE",
    "VGO",
    "P-1012A discharge",
    "External corrosion observed near the support.",
    "Clean the area and apply protective coating.",
  ],
  [
    "FR NVPS",
    "57B",
    "Crude transfer line from pump discharge to the main header",
    "62",
    "18",
    "3mm",
    "A106 Gr. B",
    "INSULATED",
    "Crude oil",
    "Main header, west side",
    "Insulation cladding is damaged at the low point.",
    "Repair cladding and inspect the pipe beneath.",
  ],
  [
    "FR NVPS",
    "58C",
    "Fuel gas line from the separator outlet to the distribution header",
    "38",
    "8",
    "1.5mm",
    "A333 Gr. 6",
    "BARE",
    "Fuel gas",
    "Near the separator outlet",
    "Coating is peeling around the pipe shoe.",
    "Prepare the surface and recoat during the next maintenance window.",
  ],
];

const OBSERVATION_CATALOG = [
  {
    observation: "Externally visual condition of line found satisfactory.",
    recommendation: "",
  },
  {
    observation: "Paint damage was observed at location as marked in iso.",
    recommendation: "Painting of the line shall be done as per the RPC.",
  },
  {
    observation: "Replacement point found.",
    recommendation: "",
  },
  {
    observation: "Black deposit observed at marked location in iso.",
    recommendation: "",
  },
  {
    observation: "Heavy black deposit observed at marked location in iso.",
    recommendation: "",
  },
  {
    observation: "Oily black deposit was observed at location as marked in iso.",
    recommendation: "",
  },
  {
    observation: "Flange provision was observed at marked location in iso.",
    recommendation: "Flange provision to be provided at mark location.",
  },
  {
    observation: "Insulation found removed at marked location in iso.",
    recommendation: "Insulation to be restored as per line spec.",
  },
  {
    observation: "Gasket found flaked at marked location in iso.",
    recommendation: "Flaked gasket to be replaced.",
  },
  {
    observation: "Short bolting observed at marked location in iso.",
    recommendation: "Short bolting to be rectified at mark location.",
  },
  {
    observation: "Valve found corroded at marked location in iso.",
    recommendation: "Valve servicing to be carried out.",
  },
  {
    observation: "Bolts/nuts found heavily corroded at marked location in iso.",
    recommendation: "Bolts/nuts to be replaced.",
  },
  {
    observation: "End blind found missing at marked location in iso.",
    recommendation: '3/4" End blind to be provided.',
  },
  {
    observation: "Insulation found damaged at marked location in iso.",
    recommendation: "Damaged insulation to be repaired as per the advisory.",
  },
  {
    observation: "Salt accumulation was observed at location as marked in iso.",
    recommendation: "",
  },
  {
    observation: "Minor salt accumulation was observed at location as marked in iso.",
    recommendation: "",
  },
  {
    observation: "Heavy salt accumulation was observed at location as marked in iso.",
    recommendation: "",
  },
   {
    observation: "Support Hanging observed at location as marked in iso.",
    recommendation: "",
  },
  {
    observation: "Minor scaling was observed at the Multiple location as marked in iso.",
    recommendation: "",
  },
  {
    observation: "Minor scaling was observed at location as marked in iso.",
    recommendation: "",
  },
  {
    observation: "Spring support found corroded at location as marked in iso.",
    recommendation: "",
  },
  {
    observation: "Support welded directly on Pipe at the location as marked in iso.",
    recommendation: "",
  }, 
  {
    observation: "Support missing observed at marked location in iso.",
    recommendation: "Support to be provided.",
  },
  {
    observation: "Trunnion Support foundation broken at marked location in iso.",
    recommendation: "Trunnion Support foundation to be repaired.",
  },
   {
    observation: "Support found offset at marked location in iso.",
    recommendation: "Support to be provided.",
  },
  {
    observation: "Support found damage at marked location in iso.",
    recommendation: "Support to be provided.",
  },
   {
    observation: "CP found missing at the location as marked in iso.",
    recommendation: "CP to be provided.",
  },
   {
    observation: "Clamp was observed at the location as marked in iso.",
    recommendation: "Clamp to removed and offer for the inspection.",
  },
  {
    observation: "Insulation to be removed and offered for inspection during turnaround at marked location in iso.",
    recommendation: "",
  },
  {
    observation: "Insulation to be removed at marked location in iso.",
    recommendation: "Remove Insulation and provide safety cage.",
  },
  {
    observation: "End cap missing at marked location in iso.",
    recommendation: "End cap to be provided.",
  },
   {
    observation: "CS-U clamp support observed corroded at marked location in iso.",
    recommendation: "Replace CS-U clamps with SS-U Clamps.",
  },
  
];

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function inferMapping(headers, fields) {
  return Object.fromEntries(
    fields.map((field) => {
      const aliases = field.aliases.map(normalize);
      const match = headers.find((header) => aliases.includes(normalize(header)));
      return [field.key, match ?? ""];
    }),
  );
}

function escapeSheetName(value) {
  return String(value || "Report")
    .replace(/[\\/?*[\]:]/g, "-")
    .slice(0, 31);
}

function safeFileName(value) {
  return String(value ?? "")
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70);
}

function buildReport(XLSX, row, mappings, customFields, rowNumber, findings) {
  const valueFor = (key) => {
    const header = mappings[key];
    return header ? (row[header] ?? "") : "";
  };
  const loopDetails = [
    ["Unit", "FR APS", "", ""],
    ["Loop no", valueFor("loop"), "", ""],
    ["Loop Description", valueFor("description"), "", ""],
    ["Operating temp (°C)", valueFor("temperature"), "", ""],
    ["Operating Pressure (KG/CM²)", valueFor("pressure"), "", ""],
    ["C.A", valueFor("ca"), "", ""],
    ["Spec", valueFor("spec"), "", ""],
    ["Insulated/Bare", valueFor("insulation"), "", ""],
    ["Service", valueFor("service"), "", ""],
    ...customFields.map((field) => [field.label, valueFor(field.key), "", ""]),
  ];
  const issueHeaderRow = loopDetails.length;
  const reportFindings = findings.length
    ? findings
    : [
        {
          location: valueFor("location"),
          observation: valueFor("observations"),
          recommendation: valueFor("recommendations"),
        },
      ];
  const data = [
    ...loopDetails,
    ["Sr No", "Location", "Observations", "Recommendations"],
    ...reportFindings.map((finding, index) => [
      finding.serial ?? index + 1,
      finding.location ?? valueFor("location"),
      finding.observation,
      finding.recommendation,
    ]),
  ];
  const worksheet = XLSX.utils.aoa_to_sheet(data);
  worksheet["!merges"] = [
    ...Array.from({ length: loopDetails.length }, (_, index) => ({
      s: { r: index, c: 1 },
      e: { r: index, c: 3 },
    })),
  ];
  worksheet["!cols"] = [
    { wch: 31 },
    { wch: 32 },
    { wch: 55 },
    { wch: 55 },
  ];
  worksheet["!rows"] = [
    ...Array.from({ length: loopDetails.length }, () => ({ hpt: 24 })),
    { hpt: 30 },
    ...reportFindings.map(() => ({ hpt: 45 })),
  ];
  worksheet["!autofilter"] = {
    ref: `A${issueHeaderRow + 1}:D${issueHeaderRow + 1}`,
  };
  worksheet["!sheetViews"] = [{ showGridLines: false }];

  const border = {
    top: { style: "thin", color: { rgb: "CCD8D3" } },
    bottom: { style: "thin", color: { rgb: "CCD8D3" } },
    left: { style: "thin", color: { rgb: "CCD8D3" } },
    right: { style: "thin", color: { rgb: "CCD8D3" } },
  };
  for (let rowIndex = 0; rowIndex < loopDetails.length; rowIndex += 1) {
    const labelCell = worksheet[XLSX.utils.encode_cell({ r: rowIndex, c: 0 })];
    const valueCell = worksheet[XLSX.utils.encode_cell({ r: rowIndex, c: 1 })];
    if (labelCell) {
      labelCell.s = {
        font: { bold: true, color: { rgb: "20332C" } },
        fill: { fgColor: { rgb: "F1F6F3" } },
        alignment: { vertical: "center", wrapText: true },
        border,
      };
    }
    if (valueCell) {
      valueCell.s = {
        font: { bold: true, color: { rgb: "172321" } },
        alignment: { vertical: "center", wrapText: true },
        border,
      };
    }
  }
  for (let column = 0; column < 4; column += 1) {
    const header = worksheet[XLSX.utils.encode_cell({ r: issueHeaderRow, c: column })];
    if (header) {
      header.s = {
        font: { bold: true, color: { rgb: "FFFFFF" } },
        fill: { fgColor: { rgb: "1D5B45" } },
        alignment: { horizontal: "center", vertical: "center", wrapText: true },
        border,
      };
    }
    for (let index = 0; index < reportFindings.length; index += 1) {
      const value = worksheet[XLSX.utils.encode_cell({
        r: issueHeaderRow + index + 1,
        c: column,
      })];
      if (value) {
        value.s = {
          alignment: { vertical: "top", wrapText: true },
          border,
        };
      }
    }
  }
  const workbook = XLSX.utils.book_new();
  const loopName = valueFor("loop") || `row-${rowNumber}`;
  XLSX.utils.book_append_sheet(workbook, worksheet, escapeSheetName(loopName));
  return workbook;
}

function App() {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [sheetName, setSheetName] = useState("");
  const [headers, setHeaders] = useState([]);
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState([]);
  const [mapping, setMapping] = useState({});
  const [customFields, setCustomFields] = useState([]);
  const [customFieldDraft, setCustomFieldDraft] = useState("");
  const [showCustomFieldInput, setShowCustomFieldInput] = useState(false);
  const [customFieldError, setCustomFieldError] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [activeTab, setActiveTab] = useState("rows");
  const [activeLoopRowId, setActiveLoopRowId] = useState(null);
  const [sheetCountDraftsByRow, setSheetCountDraftsByRow] = useState({});
  const [findingQueriesBySheet, setFindingQueriesBySheet] = useState({});
  const [selectedFindingsBySheet, setSelectedFindingsBySheet] = useState({});
  const [loopFindingsByRow, setLoopFindingsByRow] = useState({});
  const [error, setError] = useState("");
  const [exporting, setExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState("");
  const [fileNameForExcel, setFileNameForExcel] = useState("");
  const [fileNameError, setFileNameError] = useState("");

  const filteredRows = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(term),
      ),
    );
  }, [query, rows]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const displayedRows = filteredRows.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const firstDisplayedRow = filteredRows.length
    ? (currentPage - 1) * pageSize + 1
    : 0;
  const lastDisplayedRow = Math.min(currentPage * pageSize, filteredRows.length);
  const allVisibleSelected =
    displayedRows.length > 0 &&
    displayedRows.every((row) => selected.includes(row.__rowId));

  function setSource(matrix, name, workbookSheet) {
    const nonEmpty = matrix.filter((line) =>
      line.some((cell) => String(cell ?? "").trim() !== ""),
    );
    if (nonEmpty.length < 2) {
      throw new Error("This sheet needs a header row and at least one data row.");
    }
    const rawHeaders = nonEmpty[0].map((cell, index) => {
      const text = String(cell ?? "").trim();
      return text || `Column ${index + 1}`;
    });
    const uniqueHeaders = rawHeaders.map((header, index) => {
      const duplicateCount = rawHeaders
        .slice(0, index)
        .filter((existing) => existing === header).length;
      return duplicateCount ? `${header} (${duplicateCount + 1})` : header;
    });
    const parsedRows = nonEmpty.slice(1).map((cells, index) => {
      const record = Object.fromEntries(
        uniqueHeaders.map((header, column) => [header, cells[column] ?? ""]),
      );
      return { ...record, __rowId: index };
    });
    setHeaders(uniqueHeaders);
    setRows(parsedRows);
    setSelected([]);
    setActiveLoopRowId(null);
    setSheetCountDraftsByRow({});
    setFindingQueriesBySheet({});
    setSelectedFindingsBySheet({});
    setLoopFindingsByRow({});
    setMapping({
      ...inferMapping(uniqueHeaders, REPORT_FIELDS),
      ...inferMapping(uniqueHeaders, ISSUE_FIELDS),
      ...inferMapping(
        uniqueHeaders,
        customFields.map((field) => ({
          key: field.key,
          aliases: [field.label],
        })),
      ),
    });
    setFileName(name);
    setSheetName(workbookSheet);
    setQuery("");
    setPage(1);
    setError("");
    setExportMessage("");
    setFileNameError("");
    setActiveTab("rows");
  }

  async function handleUpload(file) {
    if (!file) return;
    setError("");
    setExportMessage("");
    if (file.size > 20 * 1024 * 1024) {
      setError("This file is larger than 20 MB. Please choose a smaller spreadsheet.");
      return;
    }
    try {
      const xlsxModule = await import("xlsx-js-style");
      const XLSX = xlsxModule.default ?? xlsxModule;
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: "array", cellDates: true });
      const firstSheetName = workbook.SheetNames[0];
      if (!firstSheetName) throw new Error("No worksheets were found in this file.");
      const worksheet = workbook.Sheets[firstSheetName];
      const matrix = XLSX.utils.sheet_to_json(worksheet, {
        header: 1,
        defval: "",
        raw: false,
      });
      setSource(matrix, file.name, firstSheetName);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Could not read this spreadsheet. Please try another .xlsx or .xls file.",
      );
    }
  }

  function useSample() {
    setSource([SAMPLE_HEADERS, ...SAMPLE_ROWS], "inspection-data.xlsx", "Inspection data");
  }

  function toggleRow(id) {
    setActiveLoopRowId(id);
    setSelected((current) =>
      current.includes(id)
        ? current.filter((rowId) => rowId !== id)
        : [...current, id],
    );
  }

  function toggleVisibleRows() {
    const visibleIds = displayedRows.map((row) => row.__rowId);
    setSelected((current) =>
      allVisibleSelected
        ? current.filter((id) => !visibleIds.includes(id))
        : [...new Set([...current, ...visibleIds])],
    );
  }

  function updateMapping(key, value) {
    setMapping((current) => ({ ...current, [key]: value }));
  }

  function updateLoopFindings(rowId, updater) {
    setLoopFindingsByRow((current) => {
      const currentData = current[rowId] ?? { sheetCount: 1, sheets: [] };
      return { ...current, [rowId]: updater(currentData) };
    });
  }

  function updateSheetCount(rowId, sheetCount) {
    updateLoopFindings(rowId, (currentData) => {
      const sheets = [...currentData.sheets];
      for (let index = 0; index < sheetCount; index += 1) {
        if (!sheets[index]) sheets[index] = { findings: [] };
      }
      return { ...currentData, sheetCount, sheets };
    });
    setSheetCountDraftsByRow((current) => ({
      ...current,
      [rowId]: String(sheetCount),
    }));
  }

  function toggleFindingSelection(draftKey, observation) {
    setSelectedFindingsBySheet((current) => {
      const selectedObservations = current[draftKey] ?? [];
      return {
        ...current,
        [draftKey]: selectedObservations.includes(observation)
          ? selectedObservations.filter((item) => item !== observation)
          : [...selectedObservations, observation],
      };
    });
  }

  function toggleVisibleFindingSelections(draftKey, visibleObservations) {
    setSelectedFindingsBySheet((current) => {
      const selectedObservations = current[draftKey] ?? [];
      const allVisibleSelected =
        visibleObservations.length > 0 &&
        visibleObservations.every((observation) =>
          selectedObservations.includes(observation),
        );
      return {
        ...current,
        [draftKey]: allVisibleSelected
          ? selectedObservations.filter(
              (observation) => !visibleObservations.includes(observation),
            )
          : [...new Set([...selectedObservations, ...visibleObservations])],
      };
    });
  }

  function addSelectedFindings(rowId, sheetIndex) {
    const draftKey = `${rowId}:${sheetIndex}`;
    const selectedObservations = selectedFindingsBySheet[draftKey] ?? [];
    if (!selectedObservations.length) return;
    const findingsToAdd = OBSERVATION_CATALOG.filter((item) =>
      selectedObservations.includes(item.observation),
    );
    if (!findingsToAdd.length) return;
    updateLoopFindings(rowId, (currentData) => {
      const sheets = [...currentData.sheets];
      const sheet = sheets[sheetIndex] ?? { findings: [] };
      sheets[sheetIndex] = {
        ...sheet,
        findings: [
          ...sheet.findings,
          ...findingsToAdd.map((item) => ({
            observation: item.observation,
            recommendation: item.recommendation,
          })),
        ],
      };
      return { ...currentData, sheets };
    });
    setSelectedFindingsBySheet((current) => ({ ...current, [draftKey]: [] }));
  }

  function removeFinding(rowId, sheetIndex, findingIndex) {
    updateLoopFindings(rowId, (currentData) => {
      const sheets = [...currentData.sheets];
      const sheet = sheets[sheetIndex] ?? { findings: [] };
      sheets[sheetIndex] = {
        ...sheet,
        findings: sheet.findings.filter((_, index) => index !== findingIndex),
      };
      return { ...currentData, sheets };
    });
  }

  function renderLoopFindingsEditor(row) {
    const rowId = row.__rowId;
    const loopData = loopFindingsByRow[rowId] ?? { sheetCount: 1, sheets: [] };
    const sheets = Array.from(
      { length: loopData.sheetCount },
      (_, index) => loopData.sheets[index] ?? { findings: [] },
    );
    const loopLabel =
      mapping.loop && row[mapping.loop]
        ? String(row[mapping.loop])
        : `row ${rowId + 1}`;

    return (
      <section className="loop-findings-editor">
        <div className="loop-findings-heading">
          <div>
            <strong>Findings for loop {loopLabel}</strong>
            <p>Add observations to each location sheet; recommendations are filled automatically.</p>
          </div>
          <label className="sheet-count-field">
            <span>Total location sheets (1–80)</span>
            <input
              type="number"
              min="1"
              max="80"
              step="1"
              value={sheetCountDraftsByRow[rowId] ?? String(loopData.sheetCount)}
              onChange={(event) => {
                const value = event.target.value;
                setSheetCountDraftsByRow((current) => ({
                  ...current,
                  [rowId]: value,
                }));
                const count = Number(value);
                if (Number.isInteger(count) && count >= 1 && count <= 80) {
                  updateSheetCount(rowId, count);
                }
              }}
              onBlur={(event) => {
                const count = Number(event.target.value);
                if (!Number.isInteger(count) || count < 1 || count > 80) {
                  setSheetCountDraftsByRow((current) => ({
                    ...current,
                    [rowId]: String(loopData.sheetCount),
                  }));
                }
              }}
            />
          </label>
        </div>
        <div className="location-sheets-list">
          {sheets.map((sheet, sheetIndex) => {
            const draftKey = `${rowId}:${sheetIndex}`;
            const sheetLabel = `Sht. No. ${sheetIndex + 1} of ${loopData.sheetCount}`;
            const sheetFindings = sheet.findings ?? [];
            const searchTerm = (findingQueriesBySheet[draftKey] ?? "")
              .trim()
              .toLowerCase();
            const visibleObservations = OBSERVATION_CATALOG.filter((item) =>
              item.observation.toLowerCase().includes(searchTerm),
            );
            const selectedObservations = selectedFindingsBySheet[draftKey] ?? [];
            const allVisibleSelected =
              visibleObservations.length > 0 &&
              visibleObservations.every((item) =>
                selectedObservations.includes(item.observation),
              );
            return (
              <section className="location-sheet-card" key={sheetIndex}>
                <h3>{sheetLabel}</h3>
                <div className="finding-picker">
                  <div className="finding-picker-toolbar">
                    <label className="finding-search">
                      <Search size={15} aria-hidden="true" />
                      <input
                        type="search"
                        value={findingQueriesBySheet[draftKey] ?? ""}
                        onChange={(event) =>
                          setFindingQueriesBySheet((current) => ({
                            ...current,
                            [draftKey]: event.target.value,
                          }))
                        }
                        placeholder="Search observations..."
                        aria-label={`Search observations for ${sheetLabel}`}
                      />
                    </label>
                    <span className="finding-selection-count" aria-live="polite">
                      {selectedObservations.length} selected
                    </span>
                  </div>
                  <div className="finding-options">
                    <label className="finding-option finding-select-all">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        disabled={!visibleObservations.length}
                        onChange={() =>
                          toggleVisibleFindingSelections(
                            draftKey,
                            visibleObservations.map((item) => item.observation),
                          )
                        }
                      />
                      <span>
                        Select all {searchTerm ? "matching" : "observations"}
                        <small>{visibleObservations.length} available</small>
                      </span>
                    </label>
                    <div className="finding-options-divider" />
                    {visibleObservations.length ? (
                      visibleObservations.map((item) => (
                        <label className="finding-option" key={item.observation}>
                          <input
                            type="checkbox"
                            checked={selectedObservations.includes(item.observation)}
                            onChange={() =>
                              toggleFindingSelection(draftKey, item.observation)
                            }
                          />
                          <span>{item.observation}</span>
                        </label>
                      ))
                    ) : (
                      <div className="finding-options-empty">
                        No observations match “{findingQueriesBySheet[draftKey]}”.
                      </div>
                    )}
                  </div>
                  <div className="finding-picker-footer">
                    <span>
                      {selectedObservations.length
                        ? `${selectedObservations.length} ready to add`
                        : "Choose one or more observations"}
                    </span>
                    <button
                      className="finding-add-button"
                      type="button"
                      onClick={() => addSelectedFindings(rowId, sheetIndex)}
                      disabled={!selectedObservations.length}
                    >
                      <Plus size={15} /> Add selected
                    </button>
                  </div>
                </div>
                {sheetFindings.length ? (
                  <div className="finding-table-wrap">
                    <table className="finding-list-table">
                      <thead>
                        <tr>
                          <th>Observation</th>
                          <th>Recommendation</th>
                          <th aria-label="Actions" />
                        </tr>
                      </thead>
                      <tbody>
                        {sheetFindings.map((finding, findingIndex) => (
                          <tr key={`${sheetIndex}-${findingIndex}`}>
                            <td>{finding.observation}</td>
                            <td>{finding.recommendation || <span className="empty-cell">—</span>}</td>
                            <td className="finding-remove-cell">
                              <button
                                type="button"
                                aria-label={`Remove observation ${findingIndex + 1} from ${sheetLabel}`}
                                onClick={() => removeFinding(rowId, sheetIndex, findingIndex)}
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="finding-empty-state">No observations added to this sheet.</div>
                )}
              </section>
            );
          })}
        </div>
      </section>
    );
  }

  function addCustomField(event) {
    event.preventDefault();
    const label = customFieldDraft.trim();
    if (!label) {
      setCustomFieldError("Enter a field name.");
      return;
    }
    if (
      [...REPORT_FIELDS, ...customFields].some(
        (field) => field.label.toLowerCase() === label.toLowerCase(),
      )
    ) {
      setCustomFieldError("A field with this name already exists.");
      return;
    }
    const key = `custom_${Date.now()}_${customFields.length}`;
    setCustomFields((current) => [...current, { key, label }]);
    setMapping((current) => ({
      ...current,
      [key]:
        headers.find(
          (header) => normalize(header) === normalize(label),
        ) ?? "",
    }));
    setCustomFieldDraft("");
    setCustomFieldError("");
    setShowCustomFieldInput(false);
  }

  function removeCustomField(key) {
    setCustomFields((current) => current.filter((field) => field.key !== key));
    setMapping((current) => {
      const remaining = { ...current };
      delete remaining[key];
      return remaining;
    });
  }

  async function downloadSelected() {
    if (!selected.length || exporting) return;
    const fileNamePrefix = safeFileName(fileNameForExcel.trim());
    if (!fileNamePrefix) {
      setFileNameError("Enter a valid filename to continue.");
      return;
    }
    setFileNameError("");
    setExporting(true);
    setExportMessage("");
    setError("");
    try {
      const [{ default: JSZip }, XLSX] = await Promise.all([
        import("jszip"),
        import("xlsx-js-style"),
      ]);
      const spreadsheet = XLSX.default ?? XLSX;
      const zip = new JSZip();
      const chosenRows = rows.filter((row) => selected.includes(row.__rowId));
      const fileNames = new Set();
      chosenRows.forEach((row) => {
        const loopData = loopFindingsByRow[row.__rowId] ?? {
          sheetCount: 1,
          sheets: [],
        };
        const findings = loopData.sheets
          .slice(0, loopData.sheetCount)
          .flatMap((sheet, sheetIndex) =>
            (sheet?.findings ?? []).map((finding, findingIndex) => ({
              ...finding,
              serial: findingIndex === 0 ? sheetIndex + 1 : "",
              location:
                findingIndex === 0
                  ? `Sht. No. ${sheetIndex + 1} of ${loopData.sheetCount}`
                  : "",
            })),
          );
        const workbook = buildReport(
          spreadsheet,
          row,
          mapping,
          customFields,
          row.__rowId + 2,
          findings,
        );
        const loopNo =
          safeFileName(mapping.loop ? row[mapping.loop] : "") ||
          `row-${row.__rowId + 2}`;
        const baseName = `${fileNamePrefix} LOOP NO. ${loopNo}`;
        let fileName = `${baseName}.xlsx`;
        let duplicate = 1;
        while (fileNames.has(fileName.toLowerCase())) {
          duplicate += 1;
          fileName = `${baseName}-row-${row.__rowId + 2}-${duplicate}.xlsx`;
        }
        fileNames.add(fileName.toLowerCase());
        const workbookData = spreadsheet.write(workbook, {
          bookType: "xlsx",
          type: "array",
          cellStyles: true,
        });
        zip.file(fileName, workbookData);
      });
      const archive = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(archive);
      const link = document.createElement("a");
      link.href = url;
      link.download =
        chosenRows.length === 1
          ? `${safeFileName(mapping.loop ? chosenRows[0][mapping.loop] : "") || "inspection-report"}.zip`
          : `inspection-reports-${chosenRows.length}-rows.zip`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setExportMessage(
        `${chosenRows.length} formatted workbook${chosenRows.length === 1 ? "" : "s"} ready in your ZIP.`,
      );
    } catch (exportError) {
      setError(
        exportError instanceof Error
          ? `Export failed: ${exportError.message}`
          : "Export failed. Please try again.",
      );
    } finally {
      setExporting(false);
    }
  }

  const visibleHeaders = headers.slice(0, 5);
  const extraColumns = Math.max(0, headers.length - visibleHeaders.length);
  const mappingsComplete = [...REPORT_FIELDS, ...customFields].every(
    (field) => mapping[field.key],
  );

  return (
    <div className="app-shell min-h-screen flex">
      <aside className="sidebar">
        <a href="#" className="brand" aria-label="Rowform home">
          <span className="brand-mark">
            <Sheet size={19} strokeWidth={2.2} color="#0051ff" />
          </span>
          <span>rowform<span className="brand-dot">.</span></span>
        </a>

        <div className="nav-section-label">MENU</div>
        <button className="nav-item active">
          <FileSpreadsheet size={17} />
          <span>Excel extractor</span>
        </button>
        <button className="nav-item" onClick={useSample}>
          <Files size={17} />
          <span>Try sample data</span>
          <span className="nav-shortcut">↗</span>
        </button>

        <div className="sidebar-bottom">
          <div className="sidebar-local"><CheckCircle2 size={14} /> Files stay on this device</div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumbs">
            <strong>Excel extractor</strong>
          </div>
          <div className="topbar-right">
            <span className="secure-label"><span className="secure-dot" /> Files stay on your device</span>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading">
            <div>
              <h1>Excel data extractor</h1>
              <p className="page-subtitle">Pick the rows you need. We’ll shape each one into a ready-to-share report.</p>
            </div>
            <button className="sample-link" onClick={useSample}>
              <Sparkles size={15} /> Explore with sample data
            </button>
          </section>

          <section className={`upload-card ${fileName ? "has-file" : ""}`}>
            <input
              ref={inputRef}
              type="file"
              accept=".xlsx,.xls,.xlsm,.xlsb,.csv"
              className="visually-hidden"
              onChange={(event) => {
                handleUpload(event.target.files?.[0]);
                event.target.value = "";
              }}
            />
            <div className="upload-icon"><CloudUpload size={23} strokeWidth={1.8} /></div>
            <div className="upload-copy">
              <strong>{fileName || "Bring in your spreadsheet"}</strong>
              <p>{fileName ? `${sheetName} · ${rows.length} data rows` : "Drop an Excel file here, or browse to find it on your computer."}</p>
            </div>
            <div className="upload-actions">
              {fileName && (
                <button
                  className="clear-file"
                  aria-label="Remove spreadsheet"
                  onClick={() => {
                    setFileName("");
                    setSheetName("");
                    setHeaders([]);
                    setRows([]);
                    setSelected([]);
                    setMapping({});
                    setActiveLoopRowId(null);
                    setSheetCountDraftsByRow({});
                    setFindingQueriesBySheet({});
                    setSelectedFindingsBySheet({});
                    setLoopFindingsByRow({});
                    setFileNameError("");
                    setError("");
                    setExportMessage("");
                  }}
                >
                  <X size={16} />
                </button>
              )}
              <button className="browse-button" onClick={() => inputRef.current?.click()}>
                <FileUp size={16} /> {fileName ? "Replace file" : "Choose file"}
              </button>
            </div>
            {!fileName && <span className="upload-formats">XLSX, XLS, XLSM or CSV <span>·</span> up to 20 MB</span>}
          </section>

          {error && <div className="alert error-alert"><Info size={17} /><span>{error}</span><button aria-label="Dismiss error" onClick={() => setError("")}><X size={15} /></button></div>}
          {exportMessage && <div className="alert success-alert"><CheckCircle2 size={17} /><span>{exportMessage}</span><button aria-label="Dismiss message" onClick={() => setExportMessage("")}><X size={15} /></button></div>}

          {rows.length === 0 ? (
            <section className="empty-workspace">
              <div className="empty-illustration">
                <div className="illustration-sheet"><div /><div /><div /><div /></div>
                <div className="illustration-arrow"><ArrowRight size={20} /></div>
                <div className="illustration-report"><span /><span /><span /><span /><span /></div>
                <span className="sparkle sparkle-one">✦</span>
                <span className="sparkle sparkle-two">✧</span>
              </div>
              <h2>Start with your source data</h2>
              <p>Upload an Excel workbook to preview its rows, choose the records you need, and export a separate report for each one.</p>
              <button className="empty-button" onClick={() => inputRef.current?.click()}>
                <FolderOpen size={16} /> Choose a spreadsheet
              </button>
              <button className="text-button" onClick={useSample}>Or explore a sample workbook <ArrowRight size={14} /></button>
              <div className="privacy-note"><CheckCircle2 size={14} /> Your spreadsheet is read locally and never uploaded.</div>
            </section>
          ) : (
            <>
              <section className="steps-row" aria-label="Workflow progress">
                <button className={`step ${activeTab === "rows" ? "current" : "complete"}`} onClick={() => setActiveTab("rows")}>
                  <span className="step-number">{activeTab === "rows" ? "1" : <Check size={13} />}</span>
                  <span><strong>Choose rows</strong><small>Select the records to export</small></span>
                </button>
                <span className="step-connector" />
                <button className={`step ${activeTab === "mapping" ? "current" : mappingsComplete ? "complete" : ""}`} onClick={() => setActiveTab("mapping")}>
                  <span className="step-number">{mappingsComplete ? <Check size={13} /> : "2"}</span>
                  <span><strong>Map fields</strong><small>Match your report template</small></span>
                </button>
                <span className="step-connector" />
                <div className="step">
                  <span className="step-number">3</span>
                  <span><strong>Export reports</strong><small>Download your workbooks</small></span>
                </div>
              </section>

              <section className="data-card">
                <div className="data-card-heading">
                  <div className="tabs">
                    <button className={`tab ${activeTab === "rows" ? "selected" : ""}`} onClick={() => setActiveTab("rows")}>
                      <Sheet size={15} /> Source rows <span className="tab-count">{rows.length}</span>
                    </button>
                    <button className={`tab ${activeTab === "mapping" ? "selected" : ""}`} onClick={() => setActiveTab("mapping")}>
                      <Settings2 size={15} /> Report mapping
                      {!mappingsComplete && <span className="mapping-dot" />}
                    </button>
                  </div>
                  {activeTab === "rows" ? (
                    <div className="table-actions">
                      <label className="search-field">
                        <Search size={15} />
                        <input value={query} onChange={(event) => {
                          setQuery(event.target.value);
                          setPage(1);
                        }} placeholder="Search rows..." />
                        {query && <button aria-label="Clear search" onClick={() => {
                          setQuery("");
                          setPage(1);
                        }}><X size={13} /></button>}
                      </label>
                      <span className="action-divider" />
                      <span className="sheet-name"><Sheet size={14} /> {sheetName}</span>
                    </div>
                  ) : (
                    <p className="mapping-caption">Choose which spreadsheet column fills each field in your report.</p>
                  )}
                </div>

                {activeTab === "rows" ? (
                  <>
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th className="check-col">
                              <input
                                aria-label="Select all visible rows"
                                type="checkbox"
                                checked={allVisibleSelected}
                                onChange={toggleVisibleRows}
                              />
                            </th>
                            <th className="row-number-heading">#</th>
                            {visibleHeaders.map((header) => <th key={header}>{header}</th>)}
                            {extraColumns > 0 && <th className="more-heading">+{extraColumns} more</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {displayedRows.map((row) => (
                            <Fragment key={row.__rowId}>
                              <tr
                                className={`${selected.includes(row.__rowId) ? "row-selected" : ""} ${activeLoopRowId === row.__rowId ? "row-active" : ""}`}
                                onClick={() => toggleRow(row.__rowId)}
                              >
                                <td className="check-col" onClick={(event) => {
                                  event.stopPropagation();
                                  setActiveLoopRowId(row.__rowId);
                                }}>
                                  <input aria-label={`Select row ${row.__rowId + 1}`} type="checkbox" checked={selected.includes(row.__rowId)} onChange={() => toggleRow(row.__rowId)} />
                                </td>
                                <td className="row-number">{String(row.__rowId + 1).padStart(2, "0")}</td>
                                {visibleHeaders.map((header) => <td key={header} title={String(row[header] ?? "")}>{String(row[header] ?? "") || <span className="empty-cell">—</span>}</td>)}
                                {extraColumns > 0 && <td className="more-cell">+{extraColumns} columns</td>}
                              </tr>
                              {activeLoopRowId === row.__rowId && (
                                <tr className="loop-findings-row" key={`findings-${row.__rowId}`}>
                                  <td
                                    className="loop-findings-cell"
                                    colSpan={visibleHeaders.length + 2 + (extraColumns > 0 ? 1 : 0)}
                                  >
                                    {renderLoopFindingsEditor(row)}
                                  </td>
                                </tr>
                              )}
                            </Fragment>
                          ))}
                          {filteredRows.length === 0 && <tr><td className="no-results" colSpan={visibleHeaders.length + 3}>No rows match “{query}”. Try a different search.</td></tr>}
                        </tbody>
                      </table>
                    </div>
                    <div className="table-footer">
                      <div className="table-range">
                        <span>
                          Showing <strong>{firstDisplayedRow}–{lastDisplayedRow}</strong> of{" "}
                          <strong>{filteredRows.length}</strong>
                          {query ? " matching rows" : " rows"}
                        </span>
                        <label className="page-size-control">
                          Rows per page
                          <select
                            value={pageSize}
                            onChange={(event) => {
                              setPageSize(Number(event.target.value));
                              setPage(1);
                            }}
                          >
                            {[10, 25, 50, 100].map((size) => (
                              <option key={size} value={size}>{size}</option>
                            ))}
                          </select>
                        </label>
                        <button className="select-visible" onClick={toggleVisibleRows}>
                          {allVisibleSelected ? "Clear this page" : "Select this page"}
                        </button>
                      </div>
                      <div className="pagination-controls" aria-label="Table pages">
                        <span>Page {currentPage} of {pageCount}</span>
                        <button
                          aria-label="Previous page"
                          disabled={currentPage === 1}
                          onClick={() => setPage((value) => Math.max(1, value - 1))}
                        >
                          <ChevronLeft size={15} />
                        </button>
                        <button
                          aria-label="Next page"
                          disabled={currentPage === pageCount}
                          onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                        >
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="mapping-panel">
                    <div className="mapping-section">
                      <div className="mapping-section-heading">
                        <div className="mapping-section-icon"><FileSpreadsheet size={16} /></div>
                        <div><strong>Loop details</strong><small>Report identification and operating conditions</small></div>
                        <button
                          className="add-field-button"
                          type="button"
                          onClick={() => {
                            setShowCustomFieldInput((current) => !current);
                            setCustomFieldError("");
                          }}
                        >
                          <span>+</span> Add field
                        </button>
                      </div>
                      <div className="mapping-grid">
                        {REPORT_FIELDS.map((field) => (
                          <label className="mapping-field" key={field.key}>
                            <span>{field.label}</span>
                            <span className="select-wrap">
                              <select value={mapping[field.key] || ""} onChange={(event) => updateMapping(field.key, event.target.value)}>
                                <option value="">Not mapped</option>
                                {headers.map((header) => <option value={header} key={header}>{header}</option>)}
                              </select>
                              <ChevronDown size={14} />
                            </span>
                          </label>
                        ))}
                        {customFields.map((field) => (
                          <div className="mapping-field custom-mapping-field" key={field.key}>
                            <span className="custom-field-label">
                              {field.label}
                              <button
                                type="button"
                                aria-label={`Remove ${field.label} field`}
                                onClick={() => removeCustomField(field.key)}
                              >
                                <X size={13} />
                              </button>
                            </span>
                            <span className="select-wrap">
                              <select
                                value={mapping[field.key] || ""}
                                onChange={(event) => updateMapping(field.key, event.target.value)}
                              >
                                <option value="">Not mapped</option>
                                {headers.map((header) => <option value={header} key={header}>{header}</option>)}
                              </select>
                              <ChevronDown size={14} />
                            </span>
                          </div>
                        ))}
                      </div>
                      {showCustomFieldInput && (
                        <form className="add-field-form" onSubmit={addCustomField}>
                          <label htmlFor="custom-field-name">New report field</label>
                          <div className="add-field-controls">
                            <input
                              id="custom-field-name"
                              autoFocus
                              maxLength={60}
                              value={customFieldDraft}
                              onChange={(event) => {
                                setCustomFieldDraft(event.target.value);
                                setCustomFieldError("");
                              }}
                              placeholder="e.g. Material grade"
                            />
                            <button type="submit">Add to report</button>
                            <button
                              type="button"
                              className="cancel-add-field"
                              onClick={() => {
                                setShowCustomFieldInput(false);
                                setCustomFieldDraft("");
                                setCustomFieldError("");
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                          {customFieldError && <span className="field-error">{customFieldError}</span>}
                        </form>
                      )}
                    </div>
                    <div className="mapping-note"><Info size={15} /> Unmapped report fields will be left blank in the exported reports.</div>
                  </div>
                )}
              </section>

              <section className="export-bar">
                <div className="selection-summary">
                  <span className="selection-icon"><Check size={15} /></span>
                  <span><strong>{selected.length} row{selected.length === 1 ? "" : "s"} selected</strong><small>{selected.length ? "Each row becomes its own Excel workbook" : "Select one or more rows to get started"}</small></span>
                </div>
                <label className="export-filename-field" htmlFor="excel-filename">
                  <span>Workbook filename <strong>Required</strong></span>
                  <input
                    id="excel-filename"
                    type="text"
                    value={fileNameForExcel}
                    maxLength={60}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fileNameError)}
                    aria-describedby={fileNameError ? "excel-filename-error" : undefined}
                    onChange={(event) => {
                      const value = event.target.value;
                      setFileNameForExcel(value);
                      if (safeFileName(value.trim())) setFileNameError("");
                    }}
                    placeholder="e.g. ISVL HC"
                  />
                  {fileNameError && (
                    <small id="excel-filename-error" className="filename-error" role="alert">
                      {fileNameError}
                    </small>
                  )}
                </label>
                <div className="export-controls">
                  <button className="mapping-shortcut" onClick={() => setActiveTab("mapping")}><Settings2 size={15} /> Configure fields</button>
                  <button className="export-button" onClick={downloadSelected} disabled={!selected.length || exporting}>
                    <ArrowDownToLine size={16} /> {exporting ? "Preparing..." : "Export selected"}
                    {selected.length > 0 && <span className="export-count">{selected.length}</span>}
                  </button>
                </div>
              </section>
              <div className="export-footnote"><Info size={13} /> Your selected rows are packaged as individual .xlsx reports in one ZIP download.</div>
            </>
          )}

          <footer className="page-footer">
            <span>© 2025 Rowform <span className="footer-dot">·</span> Spreadsheet work, simplified.</span>
            <span className="footer-right">            <span className="status-check"><Check size={11} /></span> Ready for local export <span className="footer-dot">·</span> <button onClick={() => setActiveTab("mapping")}>Report template</button></span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
