import { Sidebar } from "@/components/dashboard/sidebar";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Eye,
} from "lucide-react";

export default function AdminDashboard() {
  // mcok data
  const stats = [
    {
      title: "Total Users",
      value: "12,345",
      description: "Active users",
      icon: Users,
      trend: { value: 12, isPositive: true },
    },
    {
      title: "Total Products",
      value: "8,432",
      description: "Listed products",
      icon: Package,
      trend: { value: 8, isPositive: true },
    },
    {
      title: "Total Orders",
      value: "3,210",
      description: "This month",
      icon: ShoppingCart,
      trend: { value: 15, isPositive: true },
    },
    {
      title: "Revenue",
      value: "$45,231",
      description: "This month",
      icon: DollarSign,
      trend: { value: 20, isPositive: true },
    },
  ];

  const recentOrders = [
    {
      id: "ORD-001",
      customer: "John Doe",
      amount: "$129.99",
      status: "completed",
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      amount: "$89.50",
      status: "processing",
    },
    {
      id: "ORD-003",
      customer: "Bob Johnson",
      amount: "$199.99",
      status: "shipped",
    },
    {
      id: "ORD-004",
      customer: "Alice Brown",
      amount: "$59.99",
      status: "pending",
    },
  ];

  const alerts = [
    {
      type: "warning",
      message: "Low stock alert: 15 products below threshold",
    },
    { type: "info", message: "5 new seller applications pending review" },
    { type: "error", message: "2 payment disputes require attention" },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="w-64 shrink-0" />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">
              Overview of your marketplace performance and key metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Orders</CardTitle>
                <Button variant="outline" size="sm">
                  <Eye className="mr-2 h-4 w-4" />
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {order.id}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {order.customer}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">
                          {order.amount}
                        </p>
                        <Badge
                          variant={
                            order.status === "completed"
                              ? "default"
                              : order.status === "processing"
                              ? "secondary"
                              : order.status === "shipped"
                              ? "outline"
                              : "destructive"
                          }
                          className="text-xs"
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  System Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {alerts.map((alert, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border ${
                        alert.type === "error"
                          ? "border-destructive bg-destructive/10"
                          : alert.type === "warning"
                          ? "border-yellow-500 bg-yellow-50"
                          : "border-blue-500 bg-blue-50"
                      }`}
                    >
                      <p
                        className={`text-sm ${
                          alert.type === "error"
                            ? "text-destructive"
                            : alert.type === "warning"
                            ? "text-yellow-700"
                            : "text-blue-700"
                        }`}
                      >
                        {alert.message}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-20 flex-col gap-2">
                  <Users className="h-6 w-6" />
                  Manage Users
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 bg-transparent"
                >
                  <Package className="h-6 w-6" />
                  Review Products
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 bg-transparent"
                >
                  <TrendingUp className="h-6 w-6" />
                  View Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
