import type { Reporter, FullConfig, Suite, TestCase, TestResult, FullResult } from '@playwright/test/reporter';
import * as ExcelJS from 'exceljs';
import * as fs from 'fs';
import * as path from 'path';

interface TestEntry {
  title: string;
  file: string;
  module: string;
  status: string;
  duration: number;
  error: string;
  startTime: string;
  project: string;
  attachments: Array<{ name: string; path?: string; body?: Buffer }>;
}

function findMasterMatch(testTitle: string, testFile: string, masterMap: Map<string, any>): { matchedId: string; master: any; isAmbiguous: boolean } {
  const matchedIds: string[] = [];
  for (const testId of masterMap.keys()) {
    // Strict word-boundary matching only. Unrestricted includes() removed.
    const regex = new RegExp(`\\b${testId}\\b`, 'i');
    if (regex.test(testTitle) || testTitle.trim() === testId) {
      matchedIds.push(testId);
    }
  }

  if (matchedIds.length === 1) {
    const matchedId = matchedIds[0];
    return { matchedId, master: masterMap.get(matchedId), isAmbiguous: false };
  } else if (matchedIds.length > 1) {
    return { matchedId: `UNMAPPED (Ambiguous Match: ${matchedIds.join(', ')})`, master: null, isAmbiguous: true };
  } else {
    return { matchedId: 'UNMAPPED', master: null, isAmbiguous: false };
  }
}

function getValidAttachmentPath(attachments: Array<{ name: string; path?: string }>, typeFilter: string): string {
  const att = attachments.find(a => a.name?.toLowerCase().includes(typeFilter) && a.path && fs.existsSync(a.path));
  if (!att || !att.path) {
    return 'N/A';
  }

  const absPath = path.resolve(att.path);
  const cwd = process.cwd();
  const relPath = path.relative(cwd, absPath);

  // Verify resolved artifact path is inside the workspace
  if (relPath.startsWith('..') || path.isAbsolute(relPath)) {
    return att.path;
  }

  if (process.env.BUILD_URL) {
    const baseUrl = process.env.BUILD_URL.replace(/\/+$/, '') + '/';
    const normalizedRelPath = relPath.replace(/\\/g, '/');
    const encodedPath = normalizedRelPath.split('/').map(segment => encodeURIComponent(segment)).join('/');
    return `${baseUrl}artifact/${encodedPath}`;
  }

  return att.path;
}

export default class ExcelReportGenerator implements Reporter {
  private testEntries: TestEntry[] = [];

  onTestEnd(test: TestCase, result: TestResult) {
    const parentSuite = test.parent ? test.parent.title : '';
    const projectName = test.titlePath()[1] || 'chromium';

    this.testEntries.push({
      title: test.title,
      file: test.location.file,
      module: parentSuite || path.basename(test.location.file, '.spec.ts'),
      status: result.status,
      duration: (result.duration || 0) / 1000,
      error: result.error ? (result.error.message || JSON.stringify(result.error)) : '',
      startTime: new Date(result.startTime).toISOString(),
      project: projectName,
      attachments: result.attachments || []
    });
  }

  async onEnd(result: FullResult) {
    console.log('Generating ITMS Automation Excel Report via ExcelReportGenerator...');

    const masterTestCasesMap = new Map<string, { testId: string; objective: string; module: string; steps: string; expectedResult: string }>();
    try {
      const masterWorkbook = new ExcelJS.Workbook();
      const masterPath = path.resolve('test-data/ITMS_Production_Automation_Testcases.xlsx');
      if (fs.existsSync(masterPath)) {
        await masterWorkbook.xlsx.readFile(masterPath);
        const sheet = masterWorkbook.getWorksheet('Test Case');
        if (sheet) {
          sheet.eachRow((row, rowNumber) => {
            if (rowNumber >= 13) {
              const testId = row.getCell(2).value ? String(row.getCell(2).value).trim() : '';
              const objective = row.getCell(3).value ? String(row.getCell(3).value).trim() : '';
              const moduleName = row.getCell(4).value ? String(row.getCell(4).value).trim() : '';
              const steps = row.getCell(6).value ? String(row.getCell(6).value).trim() : '';
              const expectedResult = row.getCell(7).value ? String(row.getCell(7).value).trim() : '';
              if (testId) {
                masterTestCasesMap.set(testId, {
                  testId,
                  objective,
                  module: moduleName || 'LoginPage',
                  steps: steps || 'N/A',
                  expectedResult: expectedResult || 'N/A'
                });
              }
            }
          });
        }
      }
    } catch (err: any) {
      console.warn('Could not read master test cases excel:', err.message);
    }

    if (this.testEntries.length === 0) {
      const jsonPath = path.resolve('automation-results.json');
      if (fs.existsSync(jsonPath)) {
        try {
          const rawJson = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
          const parseSuite = (suite: any, parentModule = '') => {
            const moduleName = suite.title || parentModule;
            if (suite.specs) {
              for (const spec of suite.specs) {
                for (const test of spec.tests || []) {
                  for (const res of test.results || []) {
                    this.testEntries.push({
                      title: spec.title,
                      file: spec.file || '',
                      module: moduleName,
                      status: res.status,
                      duration: (res.duration || 0) / 1000,
                      error: res.error ? (res.error.message || JSON.stringify(res.error)) : '',
                      startTime: res.startTime || new Date().toISOString(),
                      project: test.projectName || 'chromium',
                      attachments: res.attachments || []
                    });
                  }
                }
              }
            }
            if (suite.suites) {
              for (const child of suite.suites) {
                parseSuite(child, moduleName);
              }
            }
          };
          if (rawJson.suites) {
            for (const s of rawJson.suites) {
              parseSuite(s);
            }
          }
        } catch (e) {}
      }
    }

    if (this.testEntries.length === 0) {
      for (const [testId, data] of masterTestCasesMap.entries()) {
        this.testEntries.push({
          title: `${testId} - ${data.objective}`,
          file: data.module,
          module: data.module,
          status: 'not_executed',
          duration: 0,
          error: 'NOT EXECUTED - No Playwright execution results found',
          startTime: new Date().toISOString(),
          project: 'chromium',
          attachments: []
        });
      }
    }

    const totalTests = this.testEntries.length;
    const passedTests = this.testEntries.filter(t => t.status === 'passed').length;
    const failedTests = this.testEntries.filter(t => t.status === 'failed' || t.status === 'timedOut').length;
    const skippedTests = this.testEntries.filter(t => t.status === 'skipped').length;
    const notExecutedTests = this.testEntries.filter(t => t.status === 'not_executed').length;
    const flakyTests = this.testEntries.filter(t => (t as any).retry > 0 && t.status === 'passed').length;

    // Pass percentage calculated strictly from executed test outcomes (excluding not_executed and skipped)
    const executedTestsCount = passedTests + failedTests;
    const passPercentage = executedTestsCount > 0 ? ((passedTests / executedTestsCount) * 100).toFixed(2) + '%' : '0.00%';
    const totalDuration = this.testEntries.reduce((acc, t) => acc + (t.duration || 0), 0).toFixed(2) + 's';
    const buildStatus = failedTests > 0 || result.status === 'failed' ? 'FAILURE' : 'SUCCESS';

    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'ITMS Playwright Automation';
    workbook.created = new Date();

    const headerFill = { type: 'pattern' as const, pattern: 'solid' as const, fgColor: { argb: '1F4E78' } };
    const headerFont = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFF' } };
    const borderStyle = {
      top: { style: 'thin' as const, color: { argb: 'D9D9D9' } },
      left: { style: 'thin' as const, color: { argb: 'D9D9D9' } },
      bottom: { style: 'thin' as const, color: { argb: 'D9D9D9' } },
      right: { style: 'thin' as const, color: { argb: 'D9D9D9' } }
    };

    // SHEET 1: Test Summary
    const summarySheet = workbook.addWorksheet('Test Summary');
    summarySheet.views = [{ showGridLines: true }];

    summarySheet.mergeCells('B2:E2');
    summarySheet.getCell('B2').value = 'ITMS Playwright Automation Execution Summary';
    summarySheet.getCell('B2').font = { name: 'Calibri', size: 16, bold: true, color: { argb: '1F4E78' } };
    summarySheet.getCell('B2').alignment = { vertical: 'middle', horizontal: 'left' };

    const summaryData = [
      ['Project Name', 'ITMS Playwright Automation'],
      ['Application URL', 'https://itms.gctp.in'],
      ['Jenkins Build Number', process.env.BUILD_NUMBER || 'Local-Build'],
      ['Execution Date and Time', new Date().toLocaleString()],
      ['Total Test Cases', totalTests],
      ['Passed Test Cases', passedTests],
      ['Failed Test Cases', failedTests],
      ['Skipped Test Cases', skippedTests],
      ['Not Executed Test Cases', notExecutedTests],
      ['Flaky Test Cases', flakyTests],
      ['Pass Percentage', passPercentage],
      ['Execution Duration', totalDuration],
      ['Build Status', buildStatus]
    ];

    const startRow = 4;
    summarySheet.getCell(`B${startRow}`).value = 'Metric';
    summarySheet.getCell(`C${startRow}`).value = 'Value';
    [summarySheet.getCell(`B${startRow}`), summarySheet.getCell(`C${startRow}`)].forEach(cell => {
      cell.fill = headerFill;
      cell.font = headerFont;
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
      cell.border = borderStyle;
    });

    summaryData.forEach((row, idx) => {
      const r = startRow + 1 + idx;
      summarySheet.getCell(`B${r}`).value = row[0];
      summarySheet.getCell(`C${r}`).value = row[1];
      summarySheet.getCell(`B${r}`).border = borderStyle;
      summarySheet.getCell(`C${r}`).border = borderStyle;
      summarySheet.getCell(`B${r}`).font = { name: 'Calibri', size: 11, bold: true };
      summarySheet.getCell(`C${r}`).font = { name: 'Calibri', size: 11 };

      if (row[0] === 'Build Status') {
        summarySheet.getCell(`C${r}`).font = { name: 'Calibri', size: 11, bold: true, color: { argb: buildStatus === 'SUCCESS' ? '00B050' : 'C00000' } };
      }
    });

    summarySheet.getColumn('B').width = 30;
    summarySheet.getColumn('C').width = 35;

    // SHEET 2: Bug Report (strictly failed and timedOut tests only)
    const bugSheet = workbook.addWorksheet('Bug Report');
    bugSheet.views = [{ showGridLines: true }];

    const bugHeaders = [
      'No.', 'Test Case ID', 'Test Name', 'Module', 'Browser', 'Execution Date',
      'Duration', 'Expected Result', 'Actual Result', 'Steps to Reproduce',
      'Error Details', 'Notes', 'Screenshot', 'Video', 'Trace'
    ];

    bugSheet.addRow([]);
    const bugHeaderRow = bugSheet.addRow(bugHeaders);
    bugHeaderRow.eachCell(cell => {
      cell.fill = headerFill;
      cell.font = headerFont;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = borderStyle;
    });

    const failedEntries = this.testEntries.filter(t => t.status === 'failed' || t.status === 'timedOut');
    failedEntries.forEach((t, idx) => {
      const matchResult = findMasterMatch(t.title, t.file, masterTestCasesMap);
      const matchedId = matchResult.matchedId;
      const master = matchResult.master || { objective: t.title, module: t.module, steps: 'N/A', expectedResult: 'N/A' };

      const isTimeout = t.status === 'timedOut' || (t.error && t.error.toLowerCase().includes('timeout'));
      const notes = isTimeout ? 'Infrastructure/Timeout - Review Required' : 'Production verification failed';

      const screenshotPath = getValidAttachmentPath(t.attachments, 'screenshot');
      const videoPath = getValidAttachmentPath(t.attachments, 'video');
      const tracePath = getValidAttachmentPath(t.attachments, 'trace');

      const row = bugSheet.addRow([
        idx + 1,
        matchedId,
        master.objective || t.title,
        master.module || t.module || 'LoginPage',
        t.project,
        new Date(t.startTime).toLocaleDateString(),
        `${t.duration.toFixed(2)}s`,
        master.expectedResult,
        t.error ? `${t.error}` : 'Test assertion failed',
        master.steps,
        t.error || 'N/A',
        notes,
        screenshotPath,
        videoPath,
        tracePath
      ]);

      row.eachCell(cell => {
        cell.border = borderStyle;
        cell.font = { name: 'Calibri', size: 10 };
        cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
      });
    });

    // SHEET 3: All Test Results (includes passed, failed, skipped, not_executed with correct status)
    const allSheet = workbook.addWorksheet('All Test Results');
    allSheet.views = [{ showGridLines: true }];

    const allHeaders = [
      'No.', 'Test Case ID', 'Test Name / Objective', 'Module', 'Browser', 'Execution Date',
      'Result', 'Duration', 'Expected Result', 'Actual Result',
      'Step Description / Steps to Reproduce', 'Comments / Notes', 'Screenshot', 'Video', 'Trace'
    ];

    allSheet.addRow([]);
    const allHeaderRow = allSheet.addRow(allHeaders);
    allHeaderRow.eachCell(cell => {
      cell.fill = headerFill;
      cell.font = headerFont;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = borderStyle;
    });

    this.testEntries.forEach((t, idx) => {
      const matchResult = findMasterMatch(t.title, t.file, masterTestCasesMap);
      const matchedId = matchResult.matchedId;
      const master = matchResult.master || { objective: t.title, module: t.module, steps: 'N/A', expectedResult: 'N/A' };
      const statusText = t.status === 'passed' ? 'Pass' : t.status === 'failed' || t.status === 'timedOut' ? 'Fail' : t.status === 'skipped' ? 'Skip' : 'Not Executed';

      const screenshotPath = getValidAttachmentPath(t.attachments, 'screenshot');
      const videoPath = getValidAttachmentPath(t.attachments, 'video');
      const tracePath = getValidAttachmentPath(t.attachments, 'trace');

      const row = allSheet.addRow([
        idx + 1,
        matchedId,
        master.objective || t.title,
        master.module || t.module || 'LoginPage',
        t.project,
        new Date(t.startTime).toLocaleDateString(),
        statusText,
        `${t.duration.toFixed(2)}s`,
        master.expectedResult,
        statusText === 'Pass' ? 'Test executed successfully and passed' : statusText === 'Fail' ? t.error || 'Test failed' : 'Test case not executed',
        master.steps,
        statusText === 'Pass' ? 'Verified successfully' : statusText === 'Fail' ? 'Check bug report for details' : 'Not executed in current test run',
        screenshotPath,
        videoPath,
        tracePath
      ]);

      row.eachCell(cell => {
        cell.border = borderStyle;
        cell.font = { name: 'Calibri', size: 10 };
        cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
      });

      const resCell = row.getCell(7);
      if (statusText === 'Pass') {
        resCell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: '00B050' } };
      } else if (statusText === 'Fail') {
        resCell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'C00000' } };
      } else {
        resCell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'ED7D31' } };
      }
    });

    // SHEET 4: Passed Tests
    const passedSheet = workbook.addWorksheet('Passed Tests');
    passedSheet.views = [{ showGridLines: true }];

    passedSheet.addRow([]);
    const passedHeaderRow = passedSheet.addRow(allHeaders);
    passedHeaderRow.eachCell(cell => {
      cell.fill = headerFill;
      cell.font = headerFont;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = borderStyle;
    });

    const passedEntries = this.testEntries.filter(t => t.status === 'passed');
    passedEntries.forEach((t, idx) => {
      const matchResult = findMasterMatch(t.title, t.file, masterTestCasesMap);
      const matchedId = matchResult.matchedId;
      const master = matchResult.master || { objective: t.title, module: t.module, steps: 'N/A', expectedResult: 'N/A' };

      const row = passedSheet.addRow([
        idx + 1,
        matchedId,
        master.objective || t.title,
        master.module || t.module || 'LoginPage',
        t.project,
        new Date(t.startTime).toLocaleDateString(),
        'Pass',
        `${t.duration.toFixed(2)}s`,
        master.expectedResult,
        'Test executed successfully and passed',
        master.steps,
        'Verified successfully',
        'N/A',
        'N/A',
        'N/A'
      ]);

      row.eachCell(cell => {
        cell.border = borderStyle;
        cell.font = { name: 'Calibri', size: 10 };
        cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
      });
      row.getCell(7).font = { name: 'Calibri', size: 10, bold: true, color: { argb: '00B050' } };
    });

    [bugSheet, allSheet, passedSheet].forEach(sheet => {
      const colWidths: { [col: number]: number } = {};
      sheet.eachRow(row => {
        row.eachCell((cell, colNumber) => {
          const val = cell.value ? String(cell.value) : '';
          const len = Math.min(val.length + 3, 50);
          if (!colWidths[colNumber] || len > colWidths[colNumber]) {
            colWidths[colNumber] = Math.max(len, 15);
          }
        });
      });
      for (const colNumber in colWidths) {
        const col = sheet.getColumn(Number(colNumber));
        col.width = colWidths[colNumber];
      }
    });

    const outputPath = path.resolve('ITMS_Automation_Report.xlsx');
    await workbook.xlsx.writeFile(outputPath);
    console.log(`ITMS Automation Excel Report generated successfully at: ${outputPath}`);
  }
}
