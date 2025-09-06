import { Sidebar } from "@/components/dashboard/sidebar";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Heart,
  CreditCard,
  Package,
  Eye,
  Star,
} from "lucide-react";

export default function BuyerDashboard() {
  // Mock data
  const stats = [
    {
      title: "Total Orders",
      value: "12",
      description: "All time",
      icon: ShoppingCart,
    },
    {
      title: "Wishlist Items",
      value: "8",
      description: "Saved products",
      icon: Heart,
    },
    {
      title: "Total Spent",
      value: "$1,234",
      description: "All time",
      icon: CreditCard,
    },
    {
      title: "Reviews Given",
      value: "9",
      description: "Product reviews",
      icon: Star,
    },
  ];

  const recentOrders = [
    {
      id: "ORD-001",
      product: "Wireless Headphones",
      amount: "$89.99",
      status: "delivered",
      date: "2024-01-15",
    },
    {
      id: "ORD-002",
      product: "Smart Watch",
      amount: "$199.99",
      status: "shipped",
      date: "2024-01-12",
    },
    {
      id: "ORD-003",
      product: "Phone Case",
      amount: "$24.99",
      status: "processing",
      date: "2024-01-10",
    },
    {
      id: "ORD-004",
      product: "Bluetooth Speaker",
      amount: "$59.99",
      status: "pending",
      date: "2024-01-08",
    },
  ];

  const wishlistItems = [
    { name: "Gaming Laptop", price: "$1,299.99", image: "/placeholder.svg" },
    {
      name: "Mechanical Keyboard",
      price: "$149.99",
      image: "/placeholder.svg",
    },
    { name: "Wireless Mouse", price: "$79.99", image: "/placeholder.svg" },
    { name: "Monitor Stand", price: "$39.99", image: "/placeholder.svg" },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="w-64 shrink-0" />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">My Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's an overview of your account activity.
            </p>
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
                        <p className="text-xs text-muted-foreground">
                          {order.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">
                          {order.amount}
                        </p>
                        <Badge
                          variant={
                            order.status === "delivered"
                              ? "default"
                              : order.status === "shipped"
                              ? "secondary"
                              : order.status === "processing"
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

            {/* Wishlist */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Wishlist</CardTitle>
                <Button variant="outline" size="sm">
                  <Heart className="mr-2 h-4 w-4" />
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {wishlistItems.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-sm">
                          {item.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {item.price}
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        Add to Cart
                      </Button>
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
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Button className="h-20 flex-col gap-2">
                  <ShoppingCart className="h-6 w-6" />
                  Browse Products
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 bg-transparent"
                >
                  <Package className="h-6 w-6" />
                  Track Orders
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 bg-transparent"
                >
                  <Heart className="h-6 w-6" />
                  View Wishlist
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col gap-2 bg-transparent"
                >
                  <CreditCard className="h-6 w-6" />
                  Payment Methods
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
