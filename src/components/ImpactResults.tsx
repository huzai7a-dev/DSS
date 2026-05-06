import { Download, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import AuditInsights from "./AuditInsights";
import type { FootprintResults } from "@/lib/calculations";

export default function ImpactResults({ results }: { results: FootprintResults }) {
  if (!results) return null;

  const chartData = [
    {
      name: "CO2 Impact",
      Current: Number(results.current.total.toFixed(1)),
      Alternative: Number(results.alt.total.toFixed(1)),
    },
  ];

  return (
    <section className="space-y-16" id="impact-results">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-heading font-bold text-foreground uppercase tracking-tight mb-2">
            Stage 03 // Impact Results
          </h2>
          <p className="text-muted-foreground text-sm tracking-widest uppercase">
            Comparative Sustainability Analysis
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="px-4 py-2 bg-accent/20 text-accent-foreground text-[10px] font-bold uppercase font-heading tracking-widest">
            Score: {results.score}/100
          </span>
          <Button
            variant="outline"
            size="icon"
            className="border-border hover:bg-muted transition-colors"
          >
            <Download className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Metric Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 border-l-4 border-border shadow-sm">
          <p className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6">
            Total Footprint (kg CO2e)
          </p>
          <div className="flex items-baseline gap-4">
            <span className="text-5xl font-heading font-bold text-foreground">
              {results.alt.total.toFixed(1)}
            </span>
            <span className="text-muted-foreground line-through text-lg">
              {results.current.total.toFixed(1)}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Current vs Alternative Projection
          </p>
        </div>

        <div className="bg-white p-8 border-l-4 border-primary shadow-sm">
          <p className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6">
            Improvement %
          </p>
          <div className="flex items-center gap-2">
            <span className="text-5xl font-heading font-bold text-primary">
              {results.improvementPercent.toFixed(1)}%
            </span>
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Calculated efficiency gain
          </p>
        </div>

        <div className="bg-primary text-primary-foreground p-8 shadow-lg">
          <p className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] opacity-70 mb-6">
            Global Alignment
          </p>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl font-heading font-bold">
              {results.score > 80 ? "Tier 1" : results.score > 50 ? "Tier 2" : "Tier 3"}
            </span>
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="h-1 bg-primary-foreground/20 w-full relative">
            <div 
              className="absolute left-0 top-0 h-full bg-primary-foreground transition-all duration-1000" 
              style={{ width: `${results.score}%` }}
            />
          </div>
        </div>
      </div>

      {/* Charts & Tables Container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Comparative Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted hover:bg-muted">
                <TableHead className="p-6 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Metric Analysis
                </TableHead>
                <TableHead className="p-6 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Current (kg CO2e)
                </TableHead>
                <TableHead className="p-6 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-primary">
                  Alternative (kg CO2e)
                </TableHead>
                <TableHead className="p-6 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Delta (Δ)
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-border/10">
              <TableRow className="hover:bg-white transition-colors">
                <TableCell className="p-6 font-heading font-bold uppercase tracking-tight">
                  Material Footprint
                </TableCell>
                <TableCell className="p-6 text-sm">{results.current.mf.toFixed(1)}</TableCell>
                <TableCell className="p-6 text-sm font-bold text-primary">
                  {results.alt.mf.toFixed(1)}
                </TableCell>
                <TableCell className="p-6 text-sm font-bold text-emerald-600">
                  -{(results.current.mf - results.alt.mf).toFixed(1)}
                </TableCell>
              </TableRow>
              <TableRow className="hover:bg-white transition-colors">
                <TableCell className="p-6 font-heading font-bold uppercase tracking-tight">
                    Energy Footprint
                </TableCell>
                <TableCell className="p-6 text-sm">{results.current.ef.toFixed(1)}</TableCell>
                <TableCell className="p-6 text-sm font-bold text-primary">
                  {results.alt.ef.toFixed(1)}
                </TableCell>
                <TableCell className="p-6 text-sm font-bold text-emerald-600">
                  -{(results.current.ef - results.alt.ef).toFixed(1)}
                </TableCell>
              </TableRow>
              <TableRow className="hover:bg-white transition-colors">
                <TableCell className="p-6 font-heading font-bold uppercase tracking-tight">
                  Water Footprint
                </TableCell>
                <TableCell className="p-6 text-sm">{results.current.wf.toFixed(1)}</TableCell>
                <TableCell className="p-6 text-sm font-bold text-primary">
                  {results.alt.wf.toFixed(1)}
                </TableCell>
                <TableCell className="p-6 text-sm font-bold text-emerald-600">
                  -{(results.current.wf - results.alt.wf).toFixed(1)}
                </TableCell>
              </TableRow>
              <TableRow className="hover:bg-white transition-colors">
                <TableCell className="p-6 font-heading font-bold uppercase tracking-tight">
                    Chemical Footprint
                </TableCell>
                <TableCell className="p-6 text-sm">{results.current.cf.toFixed(1)}</TableCell>
                <TableCell className="p-6 text-sm font-bold text-primary">
                  {results.alt.cf.toFixed(1)}
                </TableCell>
                <TableCell className="p-6 text-sm font-bold text-emerald-600">
                  -{(results.current.cf - results.alt.cf).toFixed(1)}
                </TableCell>
              </TableRow>
              <TableRow className="bg-muted/50 font-bold">
                <TableCell className="p-6 font-heading uppercase tracking-tight">
                  Total Environmental Footprint
                </TableCell>
                <TableCell className="p-6 text-sm">{results.current.total.toFixed(1)}</TableCell>
                <TableCell className="p-6 text-sm text-primary">
                  {results.alt.total.toFixed(1)}
                </TableCell>
                <TableCell className="p-6 text-sm text-emerald-600">
                  -{(results.current.total - results.alt.total).toFixed(1)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        {/* Recharts Bar Chart */}
        <div className="bg-white p-8 border border-border/50 shadow-sm h-full max-h-[400px]">
          <p className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6">
            Emissions Comparison Overview
          </p>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" tick={{ fontFamily: 'Inter', fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontFamily: 'Inter', fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }} />
                <Legend iconType="circle" wrapperStyle={{ fontFamily: 'Inter', fontSize: 13, paddingTop: '10px' }} />
                <Bar dataKey="Current" fill="#191c1e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Alternative" fill="#006c49" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <AuditInsights results={results} />
    </section>
  );
}
