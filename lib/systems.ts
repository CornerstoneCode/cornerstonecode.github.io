/**
 * Catalog for /connect.
 * SaaS names below have public API documentation (checked 3 Nov 2026).
 * SQL Server and PostgreSQL are databases, not SaaS APIs.
 * A name is an example of a system we can connect. It is not a partnership,
 * a certification, or a client claim. Do not add vendor logos.
 */

export type ListedSystem = {
  id: string;
  name: string;
  /** Two-letter monogram drawn as type, never a logo. */
  mark: string;
  /** "database" is labeled in the catalog. Everything else is an API. */
  via?: "database";
};

export type SystemCategory = {
  id: string;
  label: string;
  systems: readonly ListedSystem[];
};

export const TRADEMARK_NOTE =
  "Product names are trademarks of their owners; listed to show systems we work with, not partnerships.";

/** Kinds of systems, shown in the picker ahead of any product name. */
export const anySystems: readonly ListedSystem[] = [
  { id: "kind-homegrown", name: "Homegrown app", mark: "Hg" },
  { id: "kind-database", name: "Database", mark: "Da" },
  { id: "kind-files", name: "Files or SFTP", mark: "Ft" },
  { id: "kind-webhook", name: "Webhook", mark: "Wh" },
  { id: "kind-spreadsheet", name: "Spreadsheet", mark: "Xl" },
  { id: "kind-onprem", name: "On-prem system", mark: "On" },
];

export const systemCategories: readonly SystemCategory[] = [
  {
    id: "crm",
    label: "CRM",
    systems: [
      { id: "salesforce", name: "Salesforce", mark: "Sf" },
      { id: "hubspot", name: "HubSpot", mark: "Hs" },
      { id: "dynamics-365", name: "Microsoft Dynamics 365", mark: "D3" },
      { id: "zoho-crm", name: "Zoho CRM", mark: "Zo" },
      { id: "pipedrive", name: "Pipedrive", mark: "Pd" },
    ],
  },
  {
    id: "erp",
    label: "ERP & accounting",
    systems: [
      { id: "netsuite", name: "NetSuite", mark: "Ns" },
      { id: "sap-s4", name: "SAP S/4HANA", mark: "S4" },
      { id: "sap-b1", name: "SAP Business One", mark: "B1" },
      { id: "business-central", name: "Microsoft Dynamics 365 Business Central", mark: "BC" },
      { id: "oracle-fusion", name: "Oracle Fusion Cloud ERP", mark: "Or" },
      { id: "jd-edwards", name: "JD Edwards", mark: "JE" },
      { id: "sage-intacct", name: "Sage Intacct", mark: "In" },
      { id: "acumatica", name: "Acumatica", mark: "Ac" },
      { id: "infor", name: "Infor", mark: "If" },
      { id: "quickbooks", name: "QuickBooks Online", mark: "Qb" },
      { id: "xero", name: "Xero", mark: "Xe" },
    ],
  },
  {
    id: "hr",
    label: "HR & payroll",
    systems: [
      { id: "workday", name: "Workday", mark: "Wd" },
      { id: "adp", name: "ADP", mark: "Ad" },
      { id: "ukg", name: "UKG", mark: "Uk" },
      { id: "successfactors", name: "SAP SuccessFactors", mark: "Su" },
      { id: "bamboohr", name: "BambooHR", mark: "Ba" },
      { id: "paylocity", name: "Paylocity", mark: "Pc" },
      { id: "paychex", name: "Paychex", mark: "Px" },
      { id: "gusto", name: "Gusto", mark: "Gu" },
      { id: "rippling", name: "Rippling", mark: "Ri" },
    ],
  },
  {
    id: "itsm",
    label: "ITSM & dev",
    systems: [
      { id: "servicenow", name: "ServiceNow", mark: "Sn" },
      { id: "jira", name: "Jira", mark: "Ji" },
      { id: "jira-sm", name: "Jira Service Management", mark: "Jm" },
      { id: "zendesk", name: "Zendesk", mark: "Zd" },
      { id: "freshservice", name: "Freshservice", mark: "Fr" },
      { id: "github", name: "GitHub", mark: "Gh" },
      { id: "azure-devops", name: "Azure DevOps", mark: "Az" },
    ],
  },
  {
    id: "collaboration",
    label: "Collaboration & productivity",
    systems: [
      { id: "microsoft-365", name: "Microsoft 365 / Graph", mark: "M3" },
      { id: "teams", name: "Teams", mark: "Tm" },
      { id: "sharepoint", name: "SharePoint", mark: "Sh" },
      { id: "google-workspace", name: "Google Workspace", mark: "Gw" },
      { id: "slack", name: "Slack", mark: "Sl" },
      { id: "zoom", name: "Zoom", mark: "Zm" },
      { id: "asana", name: "Asana", mark: "As" },
      { id: "monday", name: "monday.com", mark: "Mo" },
      { id: "smartsheet", name: "Smartsheet", mark: "Sm" },
    ],
  },
  {
    id: "documents",
    label: "Documents & e-signature",
    systems: [
      { id: "box", name: "Box", mark: "Bx" },
      { id: "dropbox", name: "Dropbox", mark: "Dr" },
      { id: "egnyte", name: "Egnyte", mark: "Eg" },
      { id: "docusign", name: "DocuSign", mark: "Ds" },
      { id: "acrobat-sign", name: "Adobe Acrobat Sign", mark: "Si" },
    ],
  },
  {
    id: "identity",
    label: "Identity",
    systems: [
      { id: "okta", name: "Okta", mark: "Ok" },
      { id: "entra", name: "Microsoft Entra ID", mark: "En" },
    ],
  },
  {
    id: "commerce",
    label: "Commerce & payments",
    systems: [
      { id: "shopify", name: "Shopify", mark: "Sy" },
      { id: "bigcommerce", name: "BigCommerce", mark: "Bi" },
      { id: "adobe-commerce", name: "Adobe Commerce", mark: "Cm" },
      { id: "stripe", name: "Stripe", mark: "St" },
      { id: "paypal", name: "PayPal", mark: "Pp" },
      { id: "square", name: "Square", mark: "Qu" },
      { id: "bill", name: "Bill.com", mark: "Bl" },
      { id: "expensify", name: "Expensify", mark: "Ex" },
      { id: "coupa", name: "Coupa", mark: "Cu" },
      { id: "concur", name: "SAP Concur", mark: "Cn" },
    ],
  },
  {
    id: "marketing",
    label: "Marketing & support",
    systems: [
      { id: "marketo", name: "Marketo", mark: "Mk" },
      { id: "mailchimp", name: "Mailchimp", mark: "Mc" },
      { id: "klaviyo", name: "Klaviyo", mark: "Kl" },
      { id: "intercom", name: "Intercom", mark: "Ic" },
      { id: "twilio", name: "Twilio", mark: "Tw" },
      { id: "calendly", name: "Calendly", mark: "Ca" },
    ],
  },
  {
    id: "field",
    label: "Construction & field ops",
    systems: [
      { id: "procore", name: "Procore", mark: "Pr" },
      { id: "autodesk-cc", name: "Autodesk Construction Cloud", mark: "Au" },
      { id: "bluebeam", name: "Bluebeam", mark: "Bb" },
      { id: "servicetitan", name: "ServiceTitan", mark: "Sv" },
      { id: "field-service", name: "Salesforce Field Service", mark: "Fs" },
    ],
  },
  {
    id: "data",
    label: "Data & analytics",
    systems: [
      { id: "snowflake", name: "Snowflake", mark: "So" },
      { id: "databricks", name: "Databricks", mark: "Db" },
      { id: "bigquery", name: "BigQuery", mark: "Bq" },
      { id: "power-bi", name: "Power BI", mark: "Pb" },
      { id: "tableau", name: "Tableau", mark: "Ta" },
      { id: "sql-server", name: "SQL Server", mark: "Sq", via: "database" },
      { id: "postgresql", name: "PostgreSQL", mark: "Pg", via: "database" },
    ],
  },
  {
    id: "ai",
    label: "AI platforms",
    systems: [
      { id: "openai", name: "OpenAI", mark: "Oa" },
      { id: "claude", name: "Anthropic Claude", mark: "Cl" },
      { id: "azure-openai", name: "Azure OpenAI", mark: "Ao" },
      { id: "gemini", name: "Google Gemini", mark: "Gm" },
      { id: "bedrock", name: "Amazon Bedrock", mark: "Br" },
    ],
  },
];

export type PickerGroup = {
  id: string;
  label: string;
  systems: readonly ListedSystem[];
};

export const pickerGroups: readonly PickerGroup[] = [
  { id: "any", label: "Any system", systems: anySystems },
  ...systemCategories,
];

const byName = new Map<string, ListedSystem>();
for (const system of pickerGroups.flatMap((group) => group.systems)) {
  byName.set(system.name.toLowerCase(), system);
}

export function findSystemByName(name: string): ListedSystem | undefined {
  return byName.get(name.trim().toLowerCase());
}

export function markFor(name: string): string {
  const words = name
    .replace(/[^A-Za-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
  const first = words[0] ?? "";
  const second = words[1];
  const raw = second ? `${first.slice(0, 1)}${second.slice(0, 1)}` : first.slice(0, 2);
  const mark = raw.toUpperCase();
  return mark.length > 0 ? mark : "Sy";
}

export function catalogCount(): number {
  return systemCategories.reduce((total, category) => total + category.systems.length, 0);
}
