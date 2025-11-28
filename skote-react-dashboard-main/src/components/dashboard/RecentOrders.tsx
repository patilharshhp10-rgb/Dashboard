import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const orders = [
  { id: "#SK2540", customer: "Jacob Hunter", date: "05 Apr, 2023", total: "$392.00", status: "Paid" },
  { id: "#SK2541", customer: "Michael Morris", date: "05 Apr, 2023", total: "$520.00", status: "Pending" },
  { id: "#SK2542", customer: "Randy Matthews", date: "06 Apr, 2023", total: "$275.00", status: "Paid" },
  { id: "#SK2543", customer: "Stephen Rash", date: "07 Apr, 2023", total: "$845.00", status: "Paid" },
  { id: "#SK2544", customer: "Erica Kernan", date: "07 Apr, 2023", total: "$412.00", status: "Cancelled" },
];

export function RecentOrders() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>{order.total}</TableCell>
                <TableCell>
                  <Badge 
                    variant={
                      order.status === "Paid" 
                        ? "default" 
                        : order.status === "Pending" 
                        ? "secondary" 
                        : "destructive"
                    }
                  >
                    {order.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
