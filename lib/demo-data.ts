export type DemoUser = {
  name: string;
  email: string;
  role: string;
  status: "Active" | "Invited" | "Suspended";
};

export type DemoOrder = {
  id: string;
  customer: string;
  amount: string;
  status: "Shipped" | "Processing" | "Paid" | "Refund" | "Canceled";
};

export const DEMO_USERS: DemoUser[] = [
  {
    name: "Amelia Torres",
    email: "amelia.torres@northwind.dev",
    role: "Owner",
    status: "Active",
  },
  {
    name: "Marcus Lee",
    email: "marcus.lee@northwind.dev",
    role: "Billing Admin",
    status: "Active",
  },
  {
    name: "Priya Kapoor",
    email: "priya.kapoor@northwind.dev",
    role: "Support",
    status: "Active",
  },
  {
    name: "Daniel Kim",
    email: "daniel.kim@northwind.dev",
    role: "Editor",
    status: "Invited",
  },
  {
    name: "Sarah Okonkwo",
    email: "sarah.okonkwo@northwind.dev",
    role: "Analytics",
    status: "Suspended",
  },
];

export const DEMO_ORDERS: DemoOrder[] = [
  {
    id: "ORD-9102",
    customer: "Helix Labs Ltd.",
    amount: "$129.00",
    status: "Shipped",
  },
  {
    id: "ORD-9101",
    customer: "Mira Nguyen",
    amount: "$2,450.00",
    status: "Processing",
  },
  {
    id: "ORD-9098",
    customer: "Kiteframe Studio",
    amount: "$89.99",
    status: "Paid",
  },
  {
    id: "ORD-9094",
    customer: "OpenCellar Co.",
    amount: "$640.40",
    status: "Refund",
  },
  {
    id: "ORD-9090",
    customer: "Vertex Mobility",
    amount: "$19.20",
    status: "Canceled",
  },
];
