export interface Order {
  _id: string;
  total: number;
  status: "pending" | "completed";
  createdAt: string;
  updatedAt: string;
}
