import { Sidebar } from "@/components/dashboard/sidebar";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Package,
  ShoppingCart,
  DollarSign,
  Eye,
  TrendingUp,
  Plus,
  BarChart3,
} from "lucide-react";

export default function SellerDashboard() {
  // Mock data
  const stats = [
    {
      title: "My Products",
      value: "24",
      description: "Active listings",
      icon: Package,
      trend: { value: 3, isPositive: true },
    },
    {
      title: "Orders",
      value: "156",
      description: "This month",
      icon: ShoppingCart,
      trend: { value: 12, isPositive: true },
    },
    {
      title: "Revenue",
      value: "$3,240",
      description: "This month",
      icon: DollarSign,
      trend: { value: 18, isPositive: true },
    },
    {
      title: "Views",
      value: "1,234",
      description: "Product views",
      icon: Eye,
      trend: { value: 8, isPositive: true },
    },
  ];

  const recentOrders = [
    {
      id: "ORD-001",
      product: "Wireless Headphones",
      amount: "$89.99",
      status: "shipped",
    },
    {
      id: "ORD-002",
      product: "Smart Watch",
      amount: "$199.99",
      status: "processing",
    },
    {
      id: "ORD-003",
      product: "Phone Case",
      amount: "$24.99",
      status: "completed",
    },
    {
      id: "ORD-004",
      product: "Bluetooth Speaker",
      amount: "$59.99",
      status: "pending",
    },
  ];

  const topProducts = [
    { name: "Wireless Headphones", sales: 45, revenue: "$4,049.55" },
    { name: "Smart Watch", sales: 32, revenue: "$6,399.68" },
    { name: "Phone Case", sales: 28, revenue: "$699.72" },
    { name: "Bluetooth Speaker", sales: 21, revenue: "$1,259.79" },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="w-64 shrink-0" />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Seller Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage your products and track your sales performance.
              </p>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Recent Orders */}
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
                          {order.product}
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

            {/* Top Products */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Top Selling Products</CardTitle>
                <Button variant="outline" size="sm">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Analytics
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {product.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {product.sales} sales
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">
                          {product.revenue}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Button className="h-20 flex-col gap-2">
                  <Plus className="h-6 w-6" />
                  Add Product
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 bg-transparent"
                >
                  <Package className="h-6 w-6" />
                  Manage Inventory
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 bg-transparent"
                >
                  <ShoppingCart className="h-6 w-6" />
                  Process Orders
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
