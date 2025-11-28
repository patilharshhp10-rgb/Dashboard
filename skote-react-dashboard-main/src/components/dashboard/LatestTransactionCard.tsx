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
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CreditCard } from "lucide-react";

const transactions = [
  { 
    id: "#SK2545", 
    name: "Jacob Hunter", 
    date: "04 Oct, 2019", 
    total: "$392",
    status: "Paid",
    method: "Paypal"
  },
  { 
    id: "#SK2544", 
    name: "Ronald Taylor", 
    date: "04 Oct, 2019", 
    total: "$404",
    status: "Refund",
    method: "Visa"
  },
  { 
    id: "#SK2543", 
    name: "Barry Dick", 
    date: "05 Oct, 2019", 
    total: "$412",
    status: "Paid",
    method: "Mastercard"
  },
  { 
    id: "#SK2542", 
    name: "Juan Mitchell", 
    date: "06 Oct, 2019", 
    total: "$384",
    status: "Paid",
    method: "Paypal"
  },
  { 
    id: "#SK2541", 
    name: "Jamal Burnett", 
    date: "07 Oct, 2019", 
    total: "$380",
    status: "Chargeback",
    method: "Visa"
  },
  { 
    id: "#SK2540", 
    name: "Neal Matthews", 
    date: "07 Oct, 2019", 
    total: "$400",
    status: "Paid",
    method: "Mastercard"
  },
];

export function LatestTransactionCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Latest Transaction</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]"></TableHead>
              <TableHead>Order ID</TableHead>
              <TableHead>Billing Name</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead>Payment Method</TableHead>
              <TableHead>View Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>
                  <Checkbox />
                </TableCell>
                <TableCell className="font-medium">{transaction.id}</TableCell>
                <TableCell>{transaction.name}</TableCell>
                <TableCell className="text-muted-foreground">{transaction.date}</TableCell>
                <TableCell>{transaction.total}</TableCell>
                <TableCell>
                  <Badge 
                    variant={
                      transaction.status === "Paid" 
                        ? "default" 
                        : transaction.status === "Refund" 
                        ? "secondary" 
                        : "destructive"
                    }
                    className={
                      transaction.status === "Paid" 
                        ? "bg-success/10 text-success hover:bg-success/20"
                        : transaction.status === "Refund"
                        ? "bg-warning/10 text-warning hover:bg-warning/20"
                        : "bg-destructive/10 text-destructive hover:bg-destructive/20"
                    }
                  >
                    {transaction.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{transaction.method}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Button size="sm">View Details</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
