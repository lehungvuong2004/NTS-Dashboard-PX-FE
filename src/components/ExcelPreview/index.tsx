import React, { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx";

type ExcelPreviewPopupProps = {
  file: File | null;
  buttonText?: string;
  popupTitle?: string;
  iframeHeight?: number;
  className?: string;
};

type WorkbookState = XLSX.WorkBook | null;

export default function ExcelPreview({
  file,
  buttonText = "Xem trước dữ liệu",
  popupTitle = "Preview file Excel",
  iframeHeight = 500,
  className = "",
}: ExcelPreviewPopupProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const [workbook, setWorkbook] = useState<WorkbookState>(null);
  const [sheetNames, setSheetNames] = useState<string[]>([]);
  const [selectedSheet, setSelectedSheet] = useState<string>("");
  const [html, setHtml] = useState<string>("");

  const isExcelFile = useMemo((): boolean => {
    if (!file) return false;
    const name = file.name?.toLowerCase() || "";
    return name.endsWith(".xlsx") || name.endsWith(".xls");
  }, [file]);

  useEffect(() => {
    if (!file) {
      resetState();
      return;
    }

    if (!isExcelFile) {
      resetState();
      setError("File không phải định dạng Excel (.xlsx hoặc .xls)");
      return;
    }

    let isCancelled = false;

    const readExcelFile = async (): Promise<void> => {
      try {
        setLoading(true);
        setError("");

        const buffer = await file.arrayBuffer();
        const wb = XLSX.read(buffer, { type: "array" });

        if (!wb.SheetNames || wb.SheetNames.length === 0) {
          throw new Error("File Excel không có sheet nào");
        }

        const firstSheetName = wb.SheetNames[0];

        if (!isCancelled) {
          setWorkbook(wb);
          setSheetNames(wb.SheetNames);
          setSelectedSheet(firstSheetName);
          setHtml(buildSheetHtml(wb, firstSheetName, file.name));
        }
      } catch (err: unknown) {
        if (!isCancelled) {
          resetState();
          setError(err instanceof Error ? err.message : "Không đọc được file Excel");
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    readExcelFile();

    return () => {
      isCancelled = true;
    };
  }, [file, isExcelFile]);

  const handleOpen = (): void => {
    if (!file) {
      setError("Chưa có file để preview");
      return;
    }
    setIsOpen(true);
  };

  const handleClose = (): void => {
    setIsOpen(false);
  };

  const handleChangeSheet = (
    e: React.ChangeEvent<HTMLSelectElement>
  ): void => {
    const nextSheet = e.target.value;
    setSelectedSheet(nextSheet);

    if (!workbook || !file) return;

    const nextHtml = buildSheetHtml(workbook, nextSheet, file.name);
    setHtml(nextHtml);
  };

  function resetState(): void {
    setWorkbook(null);
    setSheetNames([]);
    setSelectedSheet("");
    setHtml("");
    setError("");
  }

  return (
    <>
      {/* <button
        type="button"
        onClick={handleOpen}
        disabled={!file || loading || !!error}
        style={styles.button}
      >
        {loading ? "Đang đọc file..." : buttonText}
      </button> */}

      <span onClick={handleOpen} className={`cursor-pointer ${className}`}>{loading ? "Đang đọc file..." : buttonText}</span>

      {error && <div style={styles.error}>{error}</div>}

      {isOpen && (
        <div
          style={styles.overlay}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
        >
          <div
            style={styles.modal}
            onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
          >
            <div style={styles.header}>
              <div style={styles.title}>{popupTitle}</div>
              <button type="button" onClick={handleClose} style={styles.closeButton}>
                ✕
              </button>
            </div>

            <div style={styles.body}>
              {sheetNames.length > 0 && (
                <div style={styles.toolbar}>
                  <label htmlFor="sheet-select" style={styles.label}>
                    Chọn sheet:
                  </label>
                  <select
                    id="sheet-select"
                    value={selectedSheet}
                    onChange={handleChangeSheet}
                    style={styles.select}
                  >
                    {sheetNames.map((sheetName) => (
                      <option key={sheetName} value={sheetName}>
                        {sheetName}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {loading ? (
                <div style={styles.message}>Đang tải preview...</div>
              ) : html ? (
                <iframe
                  title="excel-preview"
                  srcDoc={html}
                  style={{
                    width: "100%",
                    height: iframeHeight,
                    border: "1px solid #ddd",
                    borderRadius: 8,
                    background: "#fff",
                  }}
                />
              ) : (
                <div style={styles.message}>Không có dữ liệu để hiển thị</div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function buildSheetHtml(
  workbook: XLSX.WorkBook,
  sheetName: string,
  fileName: string
): string {
  const worksheet = workbook.Sheets[sheetName];
  const tableHtml = XLSX.utils.sheet_to_html(worksheet);

  return `
    <!DOCTYPE html>
    <html lang="vi">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Excel Preview</title>
        <style>
          * {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            padding: 16px;
            font-family: Arial, sans-serif;
            background: #fff;
            color: #222;
          }
          h3 {
            margin: 0 0 8px;
            font-size: 18px;
          }
          .meta {
            margin-bottom: 12px;
            font-size: 13px;
            color: #666;
          }
          .table-wrap {
            overflow: auto;
            max-width: 100%;
          }
          table {
            border-collapse: collapse;
            width: max-content;
            min-width: 100%;
          }
          th, td {
            border: 1px solid #d9d9d9;
            padding: 8px 10px;
            white-space: nowrap;
            text-align: left;
            vertical-align: top;
          }
          th {
            background: #f5f5f5;
            font-weight: 600;
          }
        </style>
      </head>
      <body>
        <h3>${escapeHtml(fileName || "Excel file")}</h3>
        <div class="meta">Sheet preview: ${escapeHtml(sheetName)}</div>
        <div class="table-wrap">
          ${tableHtml}
        </div>
      </body>
    </html>
  `;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const styles: Record<string, React.CSSProperties> = {
  button: {
    padding: "10px 16px",
    borderRadius: 8,
    border: "1px solid #1677ff",
    background: "#1677ff",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
  },
  error: {
    marginTop: 8,
    color: "#d93025",
    fontSize: 14,
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
    padding: 16,
  },
  modal: {
    width: "95%",
    maxWidth: 1200,
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 12px 40px rgba(0,0,0,0.2)",
    overflow: "hidden",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 16px",
    borderBottom: "1px solid #eee",
  },
  title: {
    fontSize: 16,
    fontWeight: 600,
  },
  closeButton: {
    border: "none",
    background: "transparent",
    fontSize: 20,
    cursor: "pointer",
    lineHeight: 1,
  },
  body: {
    padding: 16,
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: 500,
  },
  select: {
    minWidth: 220,
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #d9d9d9",
    fontSize: 14,
  },
  message: {
    padding: 24,
    textAlign: "center",
    color: "#666",
  },
};