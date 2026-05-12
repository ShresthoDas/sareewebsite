"use client";

import Link from "next/link";
import {
  Package,
  MessageSquare,
  Tags,
  Settings,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Users,
  Plus,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sampleProducts } from "@/data/sample-products";

const statsCards = [
  {
    title: "Total Products",
    value: sampleProducts.length,
    icon: Package,
    change: "+2",
    changeType: "increase",
    color: "bg-blue-500",
  },
  {
    title: "Active Inquiries",
    value: "12",
    icon: MessageSquare,
    change: "+5",
    changeType: "increase",
    color: "bg-green-500",
  },
  {
    title: "Categories",
    value: "6",
    icon: Tags,
    change: "0",
    changeType: "neutral",
    color: "bg-purple-500",
  },
  {
    title: "Revenue (MTD)",
    value: "₹2,45,000",
    icon: DollarSign,
    change: "+15%",
    changeType: "increase",
    color: "bg-secondary-dark",
  },
];

const recentInquiries = [
  {
    id: 1,
    name: "Priya Sharma",
    product: "Royal Banarasi Silk Saree",
    status: "pending",
    date: "2024-02-10",
  },
  {
    id: 2,
    name: "Ananya Reddy",
    product: "Kanjivaram Temple Border Saree",
    status: "contacted",
    date: "2024-02-09",
  },
  {
    id: 3,
    name: "Meera Iyer",
    product: "Designer Georgette Saree",
    status: "pending",
    date: "2024-02-08",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-heading text-2xl font-bold">Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Welcome back! Here's your store overview.
              </p>
            </div>
            <Button variant="gold" asChild>
              <Link href="/admin/products/new">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 rounded-lg ${stat.color} bg-opacity-10`}>
                    <stat.icon className={`h-6 w-6 ${stat.color.replace("bg-", "text-")}`} />
                  </div>
                  <span
                    className={`flex items-center text-sm font-medium ${
                      stat.changeType === "increase"
                        ? "text-green-600"
                        : stat.changeType === "decrease"
                        ? "text-red-600"
                        : "text-gray-500"
                    }`}
                  >
                    {stat.changeType === "increase" ? (
                      <ArrowUp className="h-3 w-3 mr-1" />
                    ) : stat.changeType === "decrease" ? (
                      <ArrowDown className="h-3 w-3 mr-1" />
                    ) : null}
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Inquiries */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Recent Inquiries</span>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/admin/inquiries">View All</Link>
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentInquiries.map((inquiry) => (
                    <div
                      key={inquiry.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="font-semibold text-primary text-sm">
                            {inquiry.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{inquiry.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {inquiry.product}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${
                            inquiry.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {inquiry.status}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {inquiry.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    asChild
                  >
                    <Link href="/admin/products/new">
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Product
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    asChild
                  >
                    <Link href="/admin/products">
                      <Package className="h-4 w-4 mr-2" />
                      Manage Products
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    asChild
                  >
                    <Link href="/admin/inquiries">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      View Inquiries
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    asChild
                  >
                    <Link href="/admin/settings">
                      <Settings className="h-4 w-4 mr-2" />
                      Store Settings
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Stock Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Stock Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <span className="text-sm">In Stock</span>
                    </div>
                    <span className="font-medium">6</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <span className="text-sm">Low Stock</span>
                    </div>
                    <span className="font-medium">1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span className="text-sm">Out of Stock</span>
                    </div>
                    <span className="font-medium">0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}