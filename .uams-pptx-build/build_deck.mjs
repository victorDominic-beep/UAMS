import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const workspaceDir = "C:/Users/user/Downloads/UAMS SYSTEM";
const runtimeModules = "C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules";
process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES = runtimeModules;
const runtimeNode = "C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe";
const skillDir = "C:/Users/user/.codex/plugins/cache/openai-primary-runtime/presentations/26.1123.11515/skills/presentations";
const buildDir = path.join(workspaceDir, ".uams-pptx-build");
const candidatePath = path.join(buildDir, "candidate.pptx");
const outputDir = path.join(workspaceDir, ".uams-pptx-output");
const finalPath = path.join(outputDir, "FUNAAB_UAMS_System_Documentation.pptx");
const rootDeliverable = path.join(workspaceDir, "FUNAAB_UAMS_System_Documentation.pptx");
const require = createRequire(path.join(runtimeModules, "@oai/artifact-tool", "package.json"));
const { Presentation, PresentationFile } = require("@oai/artifact-tool");

const W = 1280;
const H = 720;
const FONT = "Arial";
const C = {
  navy: "#10254B",
  navy2: "#183A70",
  cobalt: "#2457B8",
  blue: "#3A78D4",
  green: "#2A9B70",
  mint: "#DDF2E8",
  paleBlue: "#E8F0FC",
  paleGreen: "#E9F5EF",
  ink: "#17243A",
  body: "#34435A",
  muted: "#65748A",
  line: "#D8E0EB",
  paper: "#F6F8FB",
  white: "#FFFFFF",
  amber: "#D99B2B",
  paleAmber: "#FBF2DC",
  red: "#B64949",
  paleRed: "#F9EAEA",
};

const presentation = Presentation.create({ slideSize: { width: W, height: H } });

function shape(slide, geometry, x, y, w, h, fill, lineFill = "none", lineWidth = 0, name = undefined, radius = 0) {
  return slide.shapes.add({
    geometry,
    ...(name ? { name } : {}),
    position: { left: x, top: y, width: w, height: h },
    fill,
    line: { style: "solid", fill: lineFill, width: lineWidth },
    ...(radius ? { borderRadius: radius } : {}),
  });
}

function rect(slide, x, y, w, h, fill, opts = {}) {
  return shape(slide, opts.geometry || (opts.radius ? "roundRect" : "rect"), x, y, w, h, fill, opts.line || "none", opts.lineWidth || 0, opts.name, opts.radius || 0);
}

function text(slide, value, x, y, w, h, opts = {}) {
  const item = slide.shapes.add({
    geometry: "textbox",
    name: opts.name,
    position: { left: x, top: y, width: w, height: h },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  item.text = value;
  item.text.style = {
    typeface: FONT,
    fontSize: opts.size || 22,
    color: opts.color || C.body,
    bold: opts.bold || false,
    alignment: opts.align || "left",
    verticalAlignment: opts.valign || "middle",
    wrap: "square",
    autoFit: "shrinkText",
    insets: opts.insets ?? 0,
    ...(opts.italic ? { italic: true } : {}),
  };
  return item;
}

function line(slide, x, y, w, h, color, radius = 0) {
  return rect(slide, x, y, w, h, color, { radius });
}

function setNotes(slide, notes) {
  slide.speakerNotes.text = notes;
}

function baseSlide(title, eyebrow, section = "SYSTEM DOCUMENTATION") {
  const slide = presentation.slides.add();
  slide.background.fill = C.paper;
  rect(slide, 0, 0, W, 8, C.navy);
  rect(slide, 72, 43, 8, 18, C.green, { radius: 3 });
  text(slide, eyebrow.toUpperCase(), 94, 39, 690, 24, { size: 15, color: C.cobalt, bold: true });
  text(slide, title, 72, 72, 1128, 58, { size: 38, color: C.navy, bold: true });
  line(slide, 72, 143, 74, 4, C.green, 2);
  line(slide, 146, 143, 92, 4, C.cobalt, 2);
  text(slide, "FUNAAB UAMS", 72, 686, 260, 18, { size: 12, color: C.muted, bold: true });
  text(slide, String(presentation.slides.items.length).padStart(2, "0"), 1170, 684, 42, 20, { size: 13, color: C.muted, bold: true, align: "right" });
  return slide;
}

function infoCard(slide, x, y, w, h, title, body, accent = C.cobalt, opts = {}) {
  rect(slide, x, y, w, h, opts.fill || C.white, { radius: 16, line: C.line, lineWidth: 1 });
  rect(slide, x, y, 6, h, accent, { radius: 3 });
  text(slide, title.toUpperCase(), x + 22, y + 14, w - 44, 24, { size: 15, color: accent, bold: true, valign: "top" });
  text(slide, body, x + 22, y + 46, w - 44, h - 58, { size: opts.size || 21, color: opts.color || C.body, bold: opts.bold || false, valign: opts.valign || "top" });
}

function roleSlide({ title, code, index, mission, view, work, approval, limits, handoff, accent }) {
  const slide = baseSlide(title, `ROLE ${String(index).padStart(2, "0")} OF 9`);
  rect(slide, 72, 166, 292, 438, C.navy, { radius: 20 });
  rect(slide, 96, 192, 62, 6, accent, { radius: 3 });
  text(slide, code, 96, 219, 244, 32, { size: 19, color: C.mint, bold: true });
  text(slide, mission, 96, 269, 238, 164, { size: 26, color: C.white, bold: true, valign: "top" });
  line(slide, 96, 462, 212, 1, "#42608D");
  text(slide, "WORKFLOW ROLE", 96, 482, 226, 22, { size: 13, color: "#A9BFDF", bold: true });
  text(slide, handoff, 96, 512, 238, 74, { size: 17, color: C.white, valign: "top" });

  const x1 = 386;
  const gap = 16;
  const cardW = 399;
  const x2 = x1 + cardW + gap;
  infoCard(slide, x1, 166, cardW, 205, "Can view", view, C.cobalt, { size: 20 });
  infoCard(slide, x2, 166, cardW, 205, "Creates or updates", work, accent, { size: 20 });
  infoCard(slide, x1, 387, cardW, 205, "Approvals", approval, C.green, { size: 20 });
  infoCard(slide, x2, 387, cardW, 205, "Boundaries", limits, C.red, { size: 19 });
  setNotes(slide, `Source: UAMS System Design Document v1.0, sections 4 and 9. Backend implementation: backend/config/roles.js and the role-specific routes/services. Frontend implementation: src/config/roles.js and src/pages/workflows.jsx. This slide describes repository behavior; deployment status is called out where relevant.`);
  return slide;
}

// 1. Cover
{
  const slide = presentation.slides.add();
  slide.background.fill = C.navy;
  rect(slide, 0, 0, 18, H, C.green);
  text(slide, "FUNAAB  /  UAMS", 78, 73, 520, 30, { size: 19, color: "#B9CBE5", bold: true });
  text(slide, "University Asset\nManagement System", 78, 167, 736, 172, { size: 58, color: C.white, bold: true, valign: "top" });
  text(slide, "System documentation", 82, 370, 590, 48, { size: 31, color: "#D8E6F8" });
  text(slide, "Design intent, implemented workflows and current limits", 82, 433, 660, 50, { size: 22, color: "#AFC3E0" });
  rect(slide, 82, 535, 156, 5, C.green, { radius: 3 });
  text(slide, "FUNAAB  /  DEPARTMENT OF COMPUTER SCIENCE", 82, 562, 620, 26, { size: 14, color: "#B8C9E1", bold: true });
  // An abstract register mark made from editable shapes.
  rect(slide, 900, 144, 286, 412, "#173764", { radius: 24, line: "#49658E", lineWidth: 1 });
  rect(slide, 945, 194, 196, 10, C.green, { radius: 5 });
  for (let i = 0; i < 5; i++) {
    const y = 244 + i * 54;
    rect(slide, 945, y, 196, 36, i === 2 ? "#2C578D" : "#203F6B", { radius: 8 });
    rect(slide, 962, y + 13, 12, 12, i === 2 ? C.green : "#77A4DC", { radius: 6 });
    rect(slide, 987, y + 12, 126 - i * 7, 5, "#B8CBE5", { radius: 3 });
  }
  text(slide, "ONE REGISTER", 946, 520, 198, 20, { size: 13, color: "#BCD0E8", bold: true, align: "center" });
  setNotes(slide, "Prepared from the UAMS System Design Document v1.0 (November 2026), the current project frontend/backend source, and backend documentation. Sections 4, 5, 7, 8, 9, and 10 are the requirements baseline.");
}

// 2. Introduction
{
  const slide = baseSlide("A reliable record from purchase to disposal", "INTRODUCTION");
  text(slide, "University assets pass through many hands and many years. UAMS is designed to keep their identity, location, custody, financial value and approvals traceable in one lifecycle.", 74, 171, 710, 114, { size: 28, color: C.ink, bold: true, valign: "top" });
  const goals = [
    ["REGISTER", "Identify every asset with a unique PAIN."],
    ["CONTROL", "Record custody, movements and approvals."],
    ["ACCOUNT", "Track depreciation, insurance and disposal value."],
    ["VERIFY", "Preserve review evidence in an audit trail."],
  ];
  goals.forEach((g, i) => {
    const x = 74 + i * 284;
    rect(slide, x, 358, 260, 186, C.white, { radius: 18, line: C.line, lineWidth: 1 });
    text(slide, String(i + 1).padStart(2, "0"), x + 22, 378, 54, 36, { size: 25, color: C.green, bold: true });
    text(slide, g[0], x + 22, 425, 216, 24, { size: 15, color: C.cobalt, bold: true });
    text(slide, g[1], x + 22, 461, 216, 62, { size: 19, color: C.body, valign: "top" });
  });
  text(slide, "Scope follows fixed and movable assets. Student billing, payroll and external tendering sit outside the design.", 76, 588, 1080, 36, { size: 18, color: C.muted });
  setNotes(slide, "Source: UAMS System Design Document v1.0, section 1. The document defines scope across fixed and movable assets and describes the lifecycle from intake through disposal. This slide states the system objective, not a claim about quantified savings or prior records.");
}

// 3. Overview
{
  const slide = baseSlide("One asset register, eight connected services", "SYSTEM OVERVIEW");
  const services = [
    ["01", "Identity and access", "Sign-in, role checks", C.cobalt],
    ["02", "Intake and tagging", "SRV, PAIN, labels", C.green],
    ["03", "Disbursement and custody", "SIV, receipt, movement", C.blue],
    ["04", "Maintenance", "Repairs, costs, insurance", C.amber],
    ["05", "Depreciation", "Monthly NBV ledger", C.cobalt],
    ["06", "Survey and disposal", "Condition, approvals, proceeds", C.green],
    ["07", "Audit", "Hash-chained event history", C.navy2],
    ["08", "Asset register", "Identity, location, status, value", C.blue],
  ];
  services.forEach((s, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 74 + col * 286;
    const y = 184 + row * 208;
    rect(slide, x, y, 260, 172, C.white, { radius: 18, line: C.line, lineWidth: 1 });
    rect(slide, x + 20, y + 20, 42, 42, s[3], { radius: 12 });
    text(slide, s[0], x + 20, y + 20, 42, 42, { size: 16, color: C.white, bold: true, align: "center" });
    text(slide, s[1], x + 20, y + 78, 220, 34, { size: 20, color: C.navy, bold: true });
    text(slide, s[2], x + 20, y + 119, 220, 34, { size: 17, color: C.muted });
  });
  line(slide, 74, 600, 1132, 2, C.line);
  text(slide, "Every role uses the same asset identity and state history. Access checks decide which actions are available.", 76, 615, 1080, 34, { size: 20, color: C.ink, bold: true });
  setNotes(slide, "Source: UAMS System Design Document v1.0, sections 2 and 3. Actual service boundaries are described in backend/modules and backend/docs/phase5 through phase9. The asset register is a data domain, not counted as a separate SDD service.");
}

// 4. Architecture
{
  const slide = baseSlide("Four layers carry each authorised action", "SYSTEM ARCHITECTURE");
  const layers = [
    { y: 178, label: "PRESENTATION", title: "React web application", detail: "Role-based screens, forms and asset views", fill: C.paleBlue, edge: C.cobalt },
    { y: 278, label: "API", title: "Express REST service", detail: "JSON requests, bearer authentication, route permissions", fill: "#EAF1FA", edge: C.blue },
    { y: 378, label: "DOMAIN", title: "UAMS services", detail: "Intake, custody, depreciation, survey, audit and more", fill: C.paleGreen, edge: C.green },
    { y: 478, label: "DATA", title: "PostgreSQL through Prisma", detail: "Assets, vouchers, roles, financial history and audit records", fill: C.white, edge: C.navy2 },
  ];
  layers.forEach((l, i) => {
    rect(slide, 104, l.y, 700, 78, l.fill, { radius: 15, line: C.line, lineWidth: 1 });
    rect(slide, 104, l.y, 8, 78, l.edge, { radius: 4 });
    text(slide, l.label, 132, l.y + 13, 132, 19, { size: 13, color: l.edge, bold: true });
    text(slide, l.title, 268, l.y + 10, 480, 28, { size: 23, color: C.navy, bold: true });
    text(slide, l.detail, 268, l.y + 42, 492, 23, { size: 16, color: C.body });
    if (i < layers.length - 1) {
      rect(slide, 449, l.y + 78, 3, 22, C.green);
      rect(slide, 443, l.y + 94, 15, 7, C.green, { radius: 3 });
    }
  });
  rect(slide, 858, 190, 336, 176, C.navy, { radius: 18 });
  text(slide, "API CONTRACT", 884, 214, 270, 23, { size: 14, color: C.mint, bold: true });
  text(slide, "HTTPS JSON\nBearer token\nValidated route permissions", 884, 253, 270, 91, { size: 23, color: C.white, bold: true, valign: "top" });
  rect(slide, 858, 397, 336, 160, C.paleAmber, { radius: 18, line: "#E8D8B2", lineWidth: 1 });
  text(slide, "PLANNED INTERFACES", 884, 418, 270, 23, { size: 14, color: "#956B1A", bold: true });
  text(slide, "FMIS, Works systems, gate registry and printer are not connected.", 884, 453, 270, 78, { size: 20, color: C.body, valign: "top" });
  setNotes(slide, "Source: UAMS System Design Document v1.0, sections 2, 3 and 10. Actual frontend: React/Vite in src/App.jsx and src/services/uamsService.js. Backend: Express in backend/app.js with modular routes and Prisma in backend/config/prisma.js. PostgreSQL is the schema provider. External interfaces remain future work. The repo does not configure TLS 1.3 itself.");
}

// 5. Role map
{
  const slide = baseSlide("Nine official roles share one asset register", "USER RESPONSIBILITIES");
  const roleMap = [
    ["STORE_OFFICER", "Goods intake and vouchers", C.cobalt],
    ["BURSARY_ASSET_ACCOUNTANT", "Depreciation and finance", C.green],
    ["WORKS_INSPECTION_OFFICER", "Inscription and maintenance", C.blue],
    ["DEPARTMENTAL_CUSTODIAN", "Receipt and custody", C.amber],
    ["BOARD_OF_SURVEY_MEMBER", "Survey and condition", C.cobalt],
    ["INTERNAL_AUDITOR", "Audit and physical checks", C.green],
    ["BURSAR", "Capital additions and first approval", C.blue],
    ["VICE_CHANCELLOR", "Independent write-off approval", C.amber],
    ["SYSTEM_ADMINISTRATOR", "Users and access only", C.navy2],
  ];
  roleMap.forEach((r, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 74 + col * 378;
    const y = 176 + row * 138;
    rect(slide, x, y, 350, 112, C.white, { radius: 14, line: C.line, lineWidth: 1 });
    rect(slide, x, y, 7, 112, r[2], { radius: 3 });
    text(slide, r[0], x + 22, y + 18, 306, 25, { size: 16, color: r[2], bold: true });
    text(slide, r[1], x + 22, y + 56, 306, 34, { size: 19, color: C.ink, bold: true });
  });
  text(slide, "All nine roles can look up assets. Write permissions follow each role's job.", 76, 608, 1092, 38, { size: 22, color: C.navy, bold: true, align: "center" });
  setNotes(slide, "Source: UAMS System Design Document v1.0, sections 4 and 9. Role codes and server permissions: backend/config/roles.js. All nine role definitions include assets.read in the current repository. System Administrator has read-only asset lookup and no asset-write permission.");
}

// 6-14. One slide per official role.
roleSlide({
  title: "Store Officer: intake to issue", code: "STORE_OFFICER", index: 1, accent: C.cobalt,
  mission: "Records goods received and moves assets into departmental custody.",
  view: "Asset register\nSRV and SIV records\nDepartments and categories",
  work: "Create and edit draft SRVs\nSubmit SRVs and create draft SIVs\nGenerate Code 128 and QR label data",
  approval: "Approve another user's SRV or SIV\nApproval locks the voucher",
  limits: "Cannot confirm tag inscription or sign for receipt\nCannot approve a voucher they created",
  handoff: "Works confirms the physical tag. A different Store Officer approves. The destination Custodian signs receipt.",
});
roleSlide({
  title: "Bursary Asset Accountant: finance and valuation", code: "BURSARY_ASSET_ACCOUNTANT", index: 2, accent: C.green,
  mission: "Maintains asset financial measures and records disposal proceeds.",
  view: "Assets and SRV context\nDepreciation ledger and batches\nInsurance and disposal records",
  work: "Configure useful life and salvage\nRun monthly depreciation\nManage insurance records and record disposal proceeds",
  approval: "No capital-addition or write-off approval\nNo invoice reconciliation workflow is implemented",
  limits: "Cannot take the Bursar's or Vice-Chancellor's approval role\nThe invoice permission code is not a completed workflow",
  handoff: "Bursar and Vice-Chancellor authorise write-off first. Accountant records proceeds only after an asset is written off.",
});
roleSlide({
  title: "Works Inspection Officer: verifies and maintains", code: "WORKS_INSPECTION_OFFICER", index: 3, accent: C.blue,
  mission: "Confirms the physical tag and manages technical asset care.",
  view: "Asset register\nMovement and custody history\nMaintenance and insurance records",
  work: "Confirm inscription with matching PAIN\nRecord movements and maintenance\nComplete maintenance and manage insurance",
  approval: "No SRV, SIV or write-off approval\nNo custodian receipt sign-off",
  limits: "Cannot issue an asset by SIV\nCannot confirm custody receipt or bypass the PAIN check",
  handoff: "Tag confirmation changes PENDING_INSCRIPTION to IN_STORE. Store can then issue an SIV.",
});
roleSlide({
  title: "Departmental Custodian: signs for custody", code: "DEPARTMENTAL_CUSTODIAN", index: 4, accent: C.amber,
  mission: "Accepts assigned assets and reports their condition in use.",
  view: "Assets assigned to their department\nIncoming SIVs awaiting receipt\nDepartment custody history",
  work: "Confirm receipt of an approved SIV\nReport an in-service assigned asset unserviceable",
  approval: "No SIV approval permission\nReceipt is an authenticated sign-off, not a voucher approval",
  limits: "Cannot receive an SIV for another department\nCannot issue, inscribe or write off assets",
  handoff: "Custodian receipt records the assigned user and date. It moves the asset into IN_SERVICE.",
});
roleSlide({
  title: "Board of Survey Member: documents condition", code: "BOARD_OF_SURVEY_MEMBER", index: 5, accent: C.cobalt,
  mission: "Compiles survey evidence and records condition and reserve value.",
  view: "Asset register\nSurvey dockets and item status\nCondition and approval history",
  work: "Create a survey docket\nAdd eligible unserviceable assets\nRecord condition rating and reserve value",
  approval: "No Bursar or Vice-Chancellor write-off approval\nAssessment informs later decisions",
  limits: "Can add only an UNSERVICEABLE asset to a draft docket\nCannot set an arbitrary asset state",
  handoff: "The Custodian reports the asset unserviceable first. The Board assesses it before the two write-off decisions.",
});
roleSlide({
  title: "Internal Auditor: reviews and verifies", code: "INTERNAL_AUDITOR", index: 6, accent: C.green,
  mission: "Reviews records and records independent physical checks.",
  view: "Asset, voucher and custody records\nAudit history\nPhysical verification history",
  work: "Record physical verification\nVerification adds evidence without changing asset status or value",
  approval: "No operational approvals\nNo asset-management write access",
  limits: "Cannot create or edit operational records\nCannot issue, dispose, or alter the audit trail",
  handoff: "Operational events are reviewed through the audit trail. A physical check records outcome and location separately.",
});
roleSlide({
  title: "Bursar: capital additions and first decision", code: "BURSAR", index: 7, accent: C.blue,
  mission: "Controls capital additions and makes the Bursar write-off decision.",
  view: "Asset and financial records\nCapital addition history\nSurvey authorization status",
  work: "Flag a qualifying capital addition\nRecord the Bursar write-off decision",
  approval: "A different Bursar approves a flagged addition\nBursar provides the first write-off approval",
  limits: "Cannot approve their own capital addition\nCannot complete write-off alone or supply the VC decision",
  handoff: "Write-off remains pending until a different user with the Vice-Chancellor role records the second decision.",
});
roleSlide({
  title: "Vice-Chancellor: independent write-off decision", code: "VICE_CHANCELLOR", index: 8, accent: C.amber,
  mission: "Provides the independent second approval for write-off.",
  view: "Assets and survey authorization status\nBursar decision and approval history",
  work: "Record the Vice-Chancellor decision\nDecision is recorded once for the item",
  approval: "Approves only in the Vice-Chancellor capacity\nMust be a different user from the Bursar approver",
  limits: "Cannot provide the Bursar decision\nCannot write off an asset alone or bypass Board survey",
  handoff: "Only after both distinct approvals does the asset change from UNDER_SURVEY to WRITTEN_OFF.",
});
roleSlide({
  title: "System Administrator: account and access control", code: "SYSTEM_ADMINISTRATOR", index: 9, accent: C.navy2,
  mission: "Manages identities, role assignments and account status.",
  view: "User and role administration\nDepartment reference data\nRead-only asset lookup",
  work: "Create and update user accounts\nAssign roles and manage account status",
  approval: "No operational asset approvals\nNo SRV read or voucher action permission",
  limits: "Cannot create, issue, inscribe, move, depreciate, survey or dispose assets",
  handoff: "Asset actions remain with operational officers. Read-only asset lookup reflects section 9 of the design.",
});

// 15. Lifecycle
{
  const slide = baseSlide("Asset state follows controlled hand-offs", "COMPLETE ASSET LIFECYCLE");
  const stages = [
    ["01", "Goods\nreceived", "Store", C.cobalt],
    ["02", "SRV\napproved", "Second Store", C.blue],
    ["03", "PAIN\ncreated", "System", C.green],
    ["04", "Tag\nconfirmed", "Works", C.amber],
    ["05", "SIV\napproved", "Store", C.cobalt],
    ["06", "Receipt\nsigned", "Custodian", C.green],
    ["07", "Use and\nmaintenance", "Works", C.blue],
    ["08", "Survey to\ndisposal", "Board, Bursar, VC, Accountant", C.navy2],
  ];
  const startX = 72;
  const stepW = 143;
  stages.forEach((s, i) => {
    const x = startX + i * stepW;
    const y = i < 6 ? 214 : 397;
    const rowI = i < 6 ? i : i - 6;
    const rowX = startX + rowI * 568;
    if (i < 6) {
      rect(slide, x + 45, y + 25, 44, 44, s[3], { radius: 22 });
      text(slide, s[0], x + 45, y + 25, 44, 44, { size: 15, color: C.white, bold: true, align: "center" });
      text(slide, s[1], x + 4, y + 84, 126, 54, { size: 18, color: C.navy, bold: true, align: "center", valign: "top" });
      text(slide, s[2], x + 2, y + 147, 130, 25, { size: 14, color: C.muted, align: "center" });
      if (i < 5) rect(slide, x + 98, y + 44, 45, 2, C.line);
    } else {
      const xx = rowX + (i === 6 ? 40 : 322);
      rect(slide, xx + 66, y + 25, 48, 48, s[3], { radius: 24 });
      text(slide, s[0], xx + 66, y + 25, 48, 48, { size: 15, color: C.white, bold: true, align: "center" });
      text(slide, s[1], xx + 5, y + 87, 170, 58, { size: 20, color: C.navy, bold: true, align: "center", valign: "top" });
      text(slide, s[2], xx + 4, y + 152, 172, 35, { size: 14, color: C.muted, align: "center", valign: "top" });
    }
  });
  rect(slide, 72, 363, 1134, 1, C.line);
  text(slide, "Lifecycle states: PENDING_INSCRIPTION, IN_STORE, IN_SERVICE, UNDER_MAINTENANCE, then back to IN_SERVICE", 108, 579, 1060, 25, { size: 17, color: C.cobalt, bold: true, align: "center" });
  text(slide, "Retirement path: Unserviceable, survey, dual approval, written off, then disposal", 108, 611, 1060, 26, { size: 17, color: C.body, align: "center" });
  setNotes(slide, "Source: UAMS System Design Document v1.0, section 5.1 and section 7.4. Implementation: backend/docs/phase5-intake.md through phase9-survey-disposal.md; srvService, inscriptionService, sivService, maintenanceService and surveyDisposalService. SRV approval creates assets in PENDING_INSCRIPTION. SIV creation requires IN_STORE. Custodian receipt advances to IN_SERVICE. An unserviceable asset enters survey, then distinct Bursar and Vice-Chancellor approvals allow WRITTEN_OFF. Disposal records proceeds and changes status to DISPOSED.");
}

// 16. Security and approval rules
{
  const slide = baseSlide("Controls separate duties and preserve evidence", "APPROVAL AND SECURITY RULES");
  text(slide, "Two people cannot complete the same approval chain alone.", 76, 170, 1090, 38, { size: 25, color: C.navy, bold: true });
  const lanes = [
    { x: 76, title: "VOUCHER APPROVAL", color: C.cobalt, steps: [["Creator", "Store Officer"], ["Reviewer", "Different Store Officer"]], note: "SRV and SIV creator cannot approve their own voucher." },
    { x: 660, title: "WRITE-OFF APPROVAL", color: C.green, steps: [["Decision 1", "Bursar"], ["Decision 2", "Different user: Vice-Chancellor"]], note: "Asset status changes only after both approvals." },
  ];
  lanes.forEach((lane) => {
    rect(slide, lane.x, 226, 540, 226, C.white, { radius: 18, line: C.line, lineWidth: 1 });
    text(slide, lane.title, lane.x + 24, 246, 482, 24, { size: 15, color: lane.color, bold: true });
    lane.steps.forEach((s, i) => {
      const sx = lane.x + 26 + i * 251;
      rect(slide, sx, 294, 220, 72, i ? C.paleGreen : C.paleBlue, { radius: 12 });
      text(slide, s[0], sx + 14, 302, 192, 20, { size: 13, color: lane.color, bold: true, align: "center" });
      text(slide, s[1], sx + 14, 326, 192, 31, { size: 17, color: C.navy, bold: true, align: "center" });
      if (i === 0) {
        rect(slide, sx + 222, 327, 22, 2, C.muted);
        rect(slide, sx + 240, 322, 8, 12, lane.color, { radius: 4 });
      }
    });
    text(slide, lane.note, lane.x + 26, 390, 488, 43, { size: 17, color: C.body, align: "center" });
  });
  const controls = [
    ["AUTHENTICATION", "JWT bearer session\nBcrypt password hashes"],
    ["AUTHORIZATION", "Role checks run in API\nDepartment checks constrain custody"],
    ["AUDIT", "Hash-chained events\nDenied actions and business writes are recorded"],
  ];
  controls.forEach((c, i) => {
    const x = 76 + i * 380;
    text(slide, c[0], x, 485, 350, 22, { size: 14, color: C.cobalt, bold: true, align: "center" });
    text(slide, c[1], x, 515, 350, 58, { size: 18, color: C.ink, bold: true, align: "center", valign: "top" });
  });
  text(slide, "Passwords use bcrypt cost 12. The design specifies TLS 1.3; TLS termination is deployment configuration.", 80, 607, 1115, 34, { size: 16, color: C.muted, align: "center" });
  setNotes(slide, "Source: UAMS System Design Document v1.0, sections 6.2, 8 and 9. Implementation: backend/utils/separationOfDuties.js, backend/modules/intake/services/srvService.js, backend/modules/siv/services/sivService.js, backend/modules/survey-disposal/services/surveyDisposalService.js, backend/modules/audit/services/auditService.js, backend/middleware/auth.js and authorize.js. The backend uses bcrypt cost 12. The repository terminates TLS outside the app and cannot certify the production protocol version.");
}

// 17. Valuation and depreciation
{
  const slide = baseSlide("Depreciation moves book value toward salvage", "ASSET VALUATION");
  rect(slide, 76, 184, 510, 370, C.navy, { radius: 20 });
  text(slide, "STRAIGHT-LINE METHOD", 106, 212, 430, 23, { size: 14, color: C.mint, bold: true });
  text(slide, "Annual charge", 106, 258, 210, 26, { size: 17, color: "#C1D2EA" });
  text(slide, "(Historical cost − salvage value) ÷ useful life", 106, 292, 430, 58, { size: 21, color: C.white, bold: true, valign: "top" });
  text(slide, "Monthly charge", 106, 373, 210, 26, { size: 17, color: "#C1D2EA" });
  text(slide, "Annual charge ÷ 12", 106, 408, 430, 36, { size: 24, color: C.white, bold: true });
  text(slide, "The final charge is clamped so NBV stays at or above salvage value.", 106, 477, 430, 49, { size: 17, color: "#C1D2EA", valign: "top" });
  text(slide, "Worked design example", 635, 195, 536, 31, { size: 22, color: C.navy, bold: true });
  const metrics = [["COST", "₦1,200,000"], ["SALVAGE", "₦200,000"], ["LIFE", "5 years"]];
  metrics.forEach((m, i) => {
    const x = 635 + i * 181;
    rect(slide, x, 247, 164, 88, i === 1 ? C.paleGreen : C.white, { radius: 14, line: C.line, lineWidth: 1 });
    text(slide, m[0], x + 14, 261, 136, 18, { size: 12, color: C.muted, bold: true });
    text(slide, m[1], x + 14, 286, 136, 30, { size: 18, color: C.navy, bold: true });
  });
  line(slide, 653, 420, 505, 4, C.line, 2);
  rect(slide, 653, 418, 236, 8, C.green, { radius: 4 });
  [0, 1, 2, 3, 4, 5].forEach((i) => {
    const x = 653 + i * 101;
    rect(slide, x, 411, 18, 18, i === 5 ? C.amber : C.cobalt, { radius: 9 });
    text(slide, `Y${i}`, x - 7, 440, 34, 18, { size: 13, color: C.muted, bold: true, align: "center" });
  });
  text(slide, "₦200,000 per year; ₦16,666.67 per month", 651, 482, 500, 25, { size: 17, color: C.body, bold: true, align: "center" });
  text(slide, "After year one, NBV = ₦1,000,000", 651, 517, 500, 28, { size: 19, color: C.green, bold: true, align: "center" });
  text(slide, "Only depreciable assets in service with a known service date enter a batch. Capital additions are depreciated prospectively.", 78, 595, 1118, 45, { size: 17, color: C.muted, align: "center" });
  setNotes(slide, "Source: UAMS System Design Document v1.0, sections 6 and 7.2. The worked example is from section 7.2. Implementation: backend/modules/depreciation/services/depreciationService.js and backend/docs/phase8-depreciation.md. Charges post monthly using decimal arithmetic, clamping to salvage value. Only depreciable assets in service with a known in-service date are eligible. Capital additions are depreciated prospectively over remaining useful life.");
}

// 18. Additional modules
{
  const slide = baseSlide("Supporting modules record the asset context", "ADDITIONAL MODULES");
  const modules = [
    ["INSURANCE", "Works and Bursary Accountant manage policy number, coverage and expiry.", C.cobalt],
    ["MOVEMENTS", "Works records location or department transfers with immutable history.", C.green],
    ["MAINTENANCE", "Works opens and closes repair records. Routine costs remain OpEx.", C.blue],
    ["CAPITAL ADDITIONS", "Bursar flags. A different Bursar approves and NBV increases.", C.amber],
    ["SURVEY", "Board records condition and reserve value for eligible assets.", C.cobalt],
    ["DISPOSAL", "Accountant records proceeds after write-off. Backend calculates gain or loss.", C.green],
  ];
  modules.forEach((m, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 76 + col * 378;
    const y = 181 + row * 218;
    rect(slide, x, y, 350, 182, C.white, { radius: 16, line: C.line, lineWidth: 1 });
    rect(slide, x + 22, y + 24, 46, 5, m[2], { radius: 3 });
    text(slide, m[0], x + 22, y + 49, 306, 24, { size: 15, color: m[2], bold: true });
    text(slide, m[1], x + 22, y + 87, 306, 78, { size: 20, color: C.ink, valign: "top" });
  });
  text(slide, "Write-off requires the separate Bursar and Vice-Chancellor decisions before disposal.", 80, 627, 1110, 28, { size: 18, color: C.navy, bold: true, align: "center" });
  setNotes(slide, "Source: UAMS System Design Document v1.0, sections 4, 7 and 10. Implemented modules: backend/modules/insurance, assets, maintenance, capital-additions and survey-disposal; documentation in backend/docs/phase7, phase8 and phase9. Insurance authorization by Bursary Asset Accountant is in the current repository but requires deployment to become available in production.");
}

// 19. Limits and integrations
{
  const slide = baseSlide("External connections and invoice work remain pending", "LIMITATIONS AND FUTURE INTEGRATIONS");
  rect(slide, 76, 174, 523, 411, C.white, { radius: 18, line: C.line, lineWidth: 1 });
  rect(slide, 76, 174, 523, 52, C.green, { radius: 16 });
  text(slide, "WORKING IN THE REPOSITORY", 101, 187, 470, 26, { size: 16, color: C.white, bold: true });
  const done = [
    "Asset register, state history and role checks",
    "SRV, PAIN, SIV and custody workflows",
    "Monthly depreciation and financial records",
    "Insurance records, survey and disposal",
    "Barcode and QR payload generation",
  ];
  done.forEach((item, i) => {
    const y = 246 + i * 60;
    rect(slide, 101, y + 5, 18, 18, C.paleGreen, { radius: 9 });
    text(slide, "✓", 101, y + 1, 18, 22, { size: 14, color: C.green, bold: true, align: "center" });
    text(slide, item, 133, y, 430, 36, { size: 18, color: C.ink });
  });
  rect(slide, 631, 174, 573, 411, C.white, { radius: 18, line: C.line, lineWidth: 1 });
  rect(slide, 631, 174, 573, 52, C.navy2, { radius: 16 });
  text(slide, "NOT CONNECTED OR NOT IMPLEMENTED", 656, 187, 520, 26, { size: 16, color: C.white, bold: true });
  const pending = [
    ["Invoice reconciliation", "UI placeholder only. No manual API workflow or matching records."],
    ["External interfaces", "Bursary FMIS, Works system and gate registry are not connected."],
    ["Physical services", "No insurer, auction platform or thermal printer connection."],
  ];
  pending.forEach((item, i) => {
    const y = 244 + i * 100;
    text(slide, item[0].toUpperCase(), 656, y, 515, 19, { size: 13, color: C.cobalt, bold: true });
    text(slide, item[1], 656, y + 27, 515, 53, { size: 18, color: C.ink, valign: "top" });
  });
  rect(slide, 76, 609, 1128, 48, C.paleAmber, { radius: 12 });
  text(slide, "Insurance access for the Accountant and read-only System Administrator asset lookup are in source; production rollout is pending.", 97, 617, 1087, 30, { size: 16, color: "#795B1D", bold: true, align: "center" });
  setNotes(slide, "Source: UAMS System Design Document v1.0, section 10, and backend/README.md, backend/docs/phase7-maintenance-insurance-capital.md and backend/docs/phase11-demo-readiness.md. `invoice.reconcile` exists as a permission code and the frontend shows a placeholder, but no invoice model/reconciliation service/API/manual workflow exists. FMIS, Works, gate-registry, insurer, auction and printer connections are not implemented. Current authorization updates are in the repository and are not deployed to production.");
}

// 20. Close and suggested demo
{
  const slide = baseSlide("A clear sequence for the project demonstration", "CONCLUSION AND LIVE DEMONSTRATION");
  text(slide, "Show the hand-offs that make the asset record dependable.", 76, 170, 1060, 40, { size: 25, color: C.navy, bold: true });
  const demo = [
    ["01", "Store Officer\nrecords receipt and creates an SRV"],
    ["02", "Second Store Officer\napproves; PAIN is created"],
    ["03", "Works Officer\nconfirms the matching tag"],
    ["04", "Store Officer\ncreates and separately approves SIV"],
    ["05", "Custodian\nsigns receipt into service"],
    ["06", "Accountant and Works\nreview value, insurance and care"],
    ["07", "Custodian and Board\nreport and assess unserviceable asset"],
    ["08", "Bursar, VC and Auditor\napprove, record and review"],
  ];
  demo.forEach((d, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 76 + col * 286;
    const y = 244 + row * 150;
    rect(slide, x, y, 260, 120, C.white, { radius: 15, line: C.line, lineWidth: 1 });
    rect(slide, x + 18, y + 18, 38, 38, i > 5 ? C.green : C.cobalt, { radius: 19 });
    text(slide, d[0], x + 18, y + 18, 38, 38, { size: 14, color: C.white, bold: true, align: "center" });
    text(slide, d[1], x + 72, y + 18, 170, 82, { size: 17, color: C.ink, bold: true, valign: "top" });
  });
  rect(slide, 76, 565, 1128, 64, C.navy, { radius: 16 });
  text(slide, "Use a dedicated demo environment and clearly labelled sample records for the walkthrough.", 103, 579, 1070, 34, { size: 20, color: C.white, bold: true, align: "center" });
  setNotes(slide, "Suggested demonstration flow follows UAMS System Design Document v1.0, sections 4, 5, 7 and 9, and the backend Phase 5-9 workflow docs. Demonstrate only in a dedicated demo environment with sample data. Do not run the workflow against production records. Close by reviewing the audit trail and the documented unsupported integrations.");
}

if (presentation.slides.items.length !== 20) {
  throw new Error(`Expected exactly 20 slides, created ${presentation.slides.items.length}`);
}
await fs.mkdir(buildDir, { recursive: true });
await fs.mkdir(outputDir, { recursive: true });
await fs.mkdir(path.dirname(rootDeliverable), { recursive: true });
if (await fs.stat(rootDeliverable).then(() => true).catch(() => false)) {
  throw new Error(`Refusing to overwrite existing output: ${rootDeliverable}`);
}

for (let i = 0; i < presentation.slides.items.length; i++) {
  const slide = presentation.slides.items[i];
  const png = await presentation.export({ slide, format: "png", scale: 1 });
  await fs.writeFile(path.join(buildDir, `slide-${String(i + 1).padStart(2, "0")}.png`), new Uint8Array(await png.arrayBuffer()));
}
const pptx = await PresentationFile.exportPptx(presentation);
await pptx.save(candidatePath);

const { finalizePresentation } = await import(pathToFileURL(path.join(skillDir, "container_tools/artifact_tool_utils.mjs")).href);
const requirements = {
  explicitTotalSlideCount: 20,
  requiredNativeTableOwnerSlides: [],
  requiredNativeChartOwnerSlides: [],
};
const finalization = await finalizePresentation({
  ...requirements,
  workspaceDir,
  candidatePath,
  finalPath,
  pythonExecutable: "C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe",
  integrityValidatorPath: path.join(skillDir, "container_tools/inspect_presentation_package_integrity.py"),
  layoutValidatorPath: path.join(skillDir, "container_tools/inspect_presentation_layout_geometry.py"),
  layoutArgs: ["--expected-slide-size-emu", "12192000,6858000", "--validate-heading-fit"],
  fontPolicy: { basis: "design", families: [FONT] },
  verifyArtifactToolImport: true,
  receiptPath: path.join(buildDir, "FUNAAB_UAMS_System_Documentation.validation.json"),
});
await fs.copyFile(finalization.finalPath, rootDeliverable);
console.log(JSON.stringify({
  slideCount: presentation.slides.items.length,
  draft: candidatePath,
  validatedIntermediate: finalization.finalPath,
  final: rootDeliverable,
  finalBytes: (await fs.stat(rootDeliverable)).size,
  validation: finalization,
  runtimeNode,
}));
