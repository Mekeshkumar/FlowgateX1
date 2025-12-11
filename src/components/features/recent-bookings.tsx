import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { recentBookings } from "@/lib/data";
import { cn } from "@/lib/utils";

export function RecentBookings() {
  return (
    <Card className="glassmorphism">
        <CardHeader>
            <CardTitle className="font-headline">Recent Bookings</CardTitle>
            <CardDescription>
                An overview of the latest ticket purchases for your events.
            </CardDescription>
        </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Event</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentBookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                       <AvatarFallback>{booking.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="font-medium">{booking.userName}</div>
                        <div className="text-sm text-muted-foreground">{booking.userEmail}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">{booking.eventName}</TableCell>
                <TableCell>
                  <Badge 
                    className={cn({
                        "bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30": booking.status === "Confirmed",
                        "bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30": booking.status === "Pending",
                        "bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30": booking.status === "Cancelled",
                    })}
                    variant="outline"
                  >
                    {booking.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-mono">${booking.amount.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
