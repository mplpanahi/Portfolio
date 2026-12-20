export type TimeRange = "7D" | "30D" | "90D" | "1Y";
export type CustomerStatus = "Active" | "Trial" | "Churned";

export interface CustomerRecord {
  id: string;
  company: string;
  contact: string;
  email: string;
  plan: "Starter" | "Pro" | "Enterprise";
  mrr: number;
  status: CustomerStatus;
  joined: string;
}

export const ANALYTICS_SERIES: Record<
  TimeRange,
  {
    label: string;
    mrr: number;
    mrrDelta: string;
    users: number;
    usersDelta: string;
    churn: string;
    churnDelta: string;
    arpu: number;
    arpuDelta: string;
    points: { name: string; revenue: number; users: number; churned: number }[];
  }
> = {
  "7D": {
    label: "Last 7 Days",
    mrr: 48200,
    mrrDelta: "+4.2%",
    users: 3842,
    usersDelta: "+118",
    churn: "1.4%",
    churnDelta: "-0.2%",
    arpu: 126,
    arpuDelta: "+3.1%",
    points: [
      { name: "Mon", revenue: 6100, users: 490, churned: 4 },
      { name: "Tue", revenue: 6450, users: 520, churned: 3 },
      { name: "Wed", revenue: 6800, users: 540, churned: 5 },
      { name: "Thu", revenue: 6720, users: 535, churned: 2 },
      { name: "Fri", revenue: 7350, users: 590, churned: 3 },
      { name: "Sat", revenue: 7180, users: 572, churned: 2 },
      { name: "Sun", revenue: 7600, users: 595, churned: 1 },
    ],
  },
  "30D": {
    label: "Last 30 Days",
    mrr: 54800,
    mrrDelta: "+18.4%",
    users: 4120,
    usersDelta: "+486",
    churn: "1.2%",
    churnDelta: "-0.4%",
    arpu: 133,
    arpuDelta: "+6.4%",
    points: [
      { name: "Wk 1", revenue: 11200, users: 890, churned: 12 },
      { name: "Wk 2", revenue: 12900, users: 980, churned: 10 },
      { name: "Wk 3", revenue: 14400, users: 1070, churned: 9 },
      { name: "Wk 4", revenue: 16300, users: 1180, churned: 7 },
    ],
  },
  "90D": {
    label: "Last 90 Days",
    mrr: 62400,
    mrrDelta: "+24.8%",
    users: 4690,
    usersDelta: "+1,040",
    churn: "1.1%",
    churnDelta: "-0.6%",
    arpu: 139,
    arpuDelta: "+9.2%",
    points: [
      { name: "Oct", revenue: 18400, users: 1380, churned: 19 },
      { name: "Nov", revenue: 20800, users: 1540, churned: 16 },
      { name: "Dec", revenue: 23200, users: 1770, churned: 13 },
    ],
  },
  "1Y": {
    label: "Last 12 Months",
    mrr: 78500,
    mrrDelta: "+64.2%",
    users: 6240,
    usersDelta: "+2,890",
    churn: "0.9%",
    churnDelta: "-1.1%",
    arpu: 148,
    arpuDelta: "+14.5%",
    points: [
      { name: "Jan", revenue: 3200, users: 240, churned: 5 },
      { name: "Feb", revenue: 3800, users: 290, churned: 4 },
      { name: "Mar", revenue: 4400, users: 340, churned: 6 },
      { name: "Apr", revenue: 5100, users: 410, churned: 5 },
      { name: "May", revenue: 5800, users: 465, churned: 4 },
      { name: "Jun", revenue: 6400, users: 510, churned: 4 },
      { name: "Jul", revenue: 6900, users: 545, churned: 3 },
      { name: "Aug", revenue: 7400, users: 590, churned: 4 },
      { name: "Sep", revenue: 8100, users: 640, churned: 3 },
      { name: "Oct", revenue: 8600, users: 690, churned: 3 },
      { name: "Nov", revenue: 9100, users: 740, churned: 2 },
      { name: "Dec", revenue: 9700, users: 780, churned: 2 },
    ],
  },
};

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: "CUS-101",
    company: "Northwind Analytics",
    contact: "Claire Bennett",
    email: "claire@northwind.io",
    plan: "Enterprise",
    mrr: 1200,
    status: "Active",
    joined: "2026-08-14",
  },
  {
    id: "CUS-102",
    company: "Verge Logistics",
    contact: "David Kim",
    email: "d.kim@vergelogistics.com",
    plan: "Pro",
    mrr: 390,
    status: "Active",
    joined: "2026-09-02",
  },
  {
    id: "CUS-103",
    company: "Helios Health",
    contact: "Sara Lindqvist",
    email: "sara@helioshealth.co",
    plan: "Enterprise",
    mrr: 1450,
    status: "Active",
    joined: "2026-09-19",
  },
  {
    id: "CUS-104",
    company: "Cloudframe Studio",
    contact: "Tomás Alvarez",
    email: "tomas@cloudframe.dev",
    plan: "Starter",
    mrr: 99,
    status: "Trial",
    joined: "2026-11-04",
  },
  {
    id: "CUS-105",
    company: "Kitepay Systems",
    contact: "Hannah Brooks",
    email: "hannah@kitepay.io",
    plan: "Pro",
    mrr: 450,
    status: "Active",
    joined: "2026-10-11",
  },
  {
    id: "CUS-106",
    company: "Arcadia Retail",
    contact: "Omar Haddad",
    email: "omar@arcadiaretail.com",
    plan: "Starter",
    mrr: 99,
    status: "Churned",
    joined: "2026-06-28",
  },
  {
    id: "CUS-107",
    company: "PeakOps Cloud",
    contact: "Emma Watson",
    email: "emma@peakops.ai",
    plan: "Enterprise",
    mrr: 1100,
    status: "Trial",
    joined: "2026-11-22",
  },
  {
    id: "CUS-108",
    company: "Brightline Media",
    contact: "Liam O'Connor",
    email: "liam@brightline.media",
    plan: "Pro",
    mrr: 350,
    status: "Active",
    joined: "2026-07-30",
  },
];
