export type Certificate = {
  key: string;
  issuer: string;
} & (
  | { status: "verified"; title: string; month: string; monthLabel: string }
  | { status: "draft"; placeholder: string }
);

export const CERTIFICATES: readonly Certificate[] = [
  {
    key: "oracle-sql",
    status: "verified",
    title: "Database Programming with SQL",
    issuer: "Oracle",
    month: "2024-04",
    monthLabel: "Apr 2024",
  },
  {
    key: "cisco-enterprise-networking",
    status: "verified",
    title: "Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy",
    month: "2024-11",
    monthLabel: "Nov 2024",
  },
  {
    key: "cisco-packet-tracer",
    status: "verified",
    title: "Introduction to Packet Tracer",
    issuer: "Cisco Networking Academy",
    month: "2024-11",
    monthLabel: "Nov 2024",
  },
  {
    key: "red-hat",
    status: "draft",
    placeholder: "Red Hat certificate",
    issuer: "Red Hat",
  },
];
