import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Users, Inbox, TrendingUp, CheckCircle2, Clock, UserPlus,
  ChevronRight, Shield, ExternalLink
} from "lucide-react";

const statusColors = {
  prospect: "bg-slate-100 text-slate-700",
  active: "bg-blue-100 text-blue-700",
  committed: "bg-emerald-100 text-emerald-700",
  enrolled: "bg-purple-100 text-purple-700",
};

const inquiryStatusColors = {
  new: "bg-amber-100 text-amber-700",
  contacted: "bg-blue-100 text-blue-700",
  in_progress: "bg-emerald-100 text-emerald-700",
  closed: "bg-slate-100 text-slate-700",
};

export default function Dashboard() {
  const { data: athletes = [] } = useQuery({
    queryKey: ["athletes"],
    queryFn: () => base44.entities.Athlete.list("-created_date", 100),
  });

  const { data: inquiries = [] } = useQuery({
    queryKey: ["inquiries"],
    queryFn: () => base44.entities.Inquiry.list("-created_date", 50),
  });

  const stats = [
    { title: "Total Athletes", value: athletes.length, icon: Users, color: "bg-blue-500" },
    { title: "Active Recruiting", value: athletes.filter(a => a.status === "active").length, icon: TrendingUp, color: "bg-emerald-500" },
    { title: "Committed", value: athletes.filter(a => a.status === "committed").length, icon: CheckCircle2, color: "bg-purple-500" },
    { title: "New Inquiries", value: inquiries.filter(i => i.status === "new").length, icon: Inbox, color: "bg-amber-500" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-emerald-600" />
            <h1 className="text-xl font-bold text-slate-900">GK Recruit Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to={createPageUrl("Home")}>
              <Button variant="ghost" size="sm" className="text-slate-500">
                <ExternalLink className="w-4 h-4 mr-1" /> View Site
              </Button>
            </Link>
            <Link to={createPageUrl("ManageAthlete")}>
              <Button size="sm" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold">
                <UserPlus className="w-4 h-4 mr-1" /> Add Athlete
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Card key={i} className="border-0 shadow-sm">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl ${stat.color} bg-opacity-10 flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${stat.color.replace("bg-", "text-")}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-xs text-slate-500">{stat.title}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Tabs defaultValue="athletes">
          <TabsList className="bg-white border border-slate-200">
            <TabsTrigger value="athletes">Athletes</TabsTrigger>
            <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
          </TabsList>

          <TabsContent value="athletes" className="mt-4">
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Athletes</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50">
                        <TableHead>Name</TableHead>
                        <TableHead>Grad Year</TableHead>
                        <TableHead>Division</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Club</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {athletes.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-12 text-slate-400">
                            No athletes yet. Add your first athlete to get started.
                          </TableCell>
                        </TableRow>
                      )}
                      {athletes.map((athlete) => (
                        <TableRow key={athlete.id} className="hover:bg-slate-50/50">
                          <TableCell className="font-medium text-slate-900">
                            {athlete.first_name} {athlete.last_name}
                          </TableCell>
                          <TableCell className="text-slate-600">{athlete.graduation_year || "—"}</TableCell>
                          <TableCell>
                            {athlete.target_division ? (
                              <Badge variant="outline" className="font-medium">
                                {athlete.target_division}
                              </Badge>
                            ) : "—"}
                          </TableCell>
                          <TableCell>
                            <Badge className={`${statusColors[athlete.status]} border-0 font-medium`}>
                              {athlete.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-slate-500">{athlete.club_team || "—"}</TableCell>
                          <TableCell>
                            <Link to={createPageUrl(`ManageAthlete?id=${athlete.id}`)}>
                              <Button variant="ghost" size="sm">
                                <ChevronRight className="w-4 h-4" />
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inquiries" className="mt-4">
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Inquiries</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50">
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inquiries.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-12 text-slate-400">
                            No inquiries yet.
                          </TableCell>
                        </TableRow>
                      )}
                      {inquiries.map((inq) => (
                        <TableRow key={inq.id} className="hover:bg-slate-50/50">
                          <TableCell className="font-medium text-slate-900">{inq.name}</TableCell>
                          <TableCell className="text-slate-600">{inq.email}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="capitalize font-medium">
                              {inq.inquiry_type?.replace("_", " ")}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={`${inquiryStatusColors[inq.status]} border-0 font-medium`}>
                              {inq.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-slate-500 text-sm">
                            {inq.created_date ? new Date(inq.created_date).toLocaleDateString() : "—"}
                          </TableCell>
                          <TableCell>
                            <Link to={createPageUrl(`InquiryDetail?id=${inq.id}`)}>
                              <Button variant="ghost" size="sm">
                                <ChevronRight className="w-4 h-4" />
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}