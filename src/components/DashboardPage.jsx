import React, { useState } from 'react';
import {
  LayoutGrid,
  Layers,
  Activity,
  FileText,
  Headphones,
  ArrowLeft,
  Search,
  Download,
  Menu,
  X,
  Check
} from 'lucide-react';
import {
  DASHBOARD_PERIODS,
  INSTRUMENT_SHARE,
  UNIT_LEDGER
} from '../data/dashboardData';

export default function DashboardPage({ onBackToStore }) {
  const [activeNav, setActiveNav] = useState('overview');
  const [periodKey, setPeriodKey] = useState('nov-2026');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSerial, setSelectedSerial] = useState('MH-04-084');
  const [hoveredPointIndex, setHoveredPointIndex] = useState(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [exported, setExported] = useState(false);

  const periodData = DASHBOARD_PERIODS[periodKey];

  const navGroups = [
    {
      label: 'Operations',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutGrid },
        { id: 'allocations', label: 'Batch allocations', icon: Layers },
        { id: 'calibration', label: 'Acoustic calibration', icon: Activity }
      ]
    },
    {
      label: 'Atelier records',
      items: [
        { id: 'ledger', label: 'Unit ledger', icon: FileText },
        { id: 'auditions', label: 'Client auditions', icon: Headphones }
      ]
    }
  ];

  // Filter ledger rows
  const filteredRows = UNIT_LEDGER.filter((row) => {
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      row.serial.toLowerCase().includes(q) ||
      row.instrument.toLowerCase().includes(q) ||
      row.destination.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const selectedUnit = UNIT_LEDGER.find((u) => u.serial === selectedSerial) || UNIT_LEDGER[0];

  // SVG Chart geometry
  const chartWidth = 680;
  const chartHeight = 240;
  const padLeft = 52;
  const padRight = 20;
  const padTop = 16;
  const padBottom = 32;
  const plotW = chartWidth - padLeft - padRight;
  const plotH = chartHeight - padTop - padBottom;

  const maxVal = Math.max(...periodData.series.map((d) => d.batch04)) * 1.1;
  const minVal = 0;

  const getX = (idx) =>
    padLeft + (idx / Math.max(1, periodData.series.length - 1)) * plotW;
  const getY = (val) =>
    padTop + plotH - ((val - minVal) / (maxVal - minVal)) * plotH;

  const buildPath = (key) =>
    periodData.series
      .map((d, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx).toFixed(1)} ${getY(d[key]).toFixed(1)}`)
      .join(' ');

  const gridTicks = [0, 0.33, 0.66, 1].map((t) => Math.round((maxVal * t) / 1000) * 1000);

  const handleExport = () => {
    const csvHeader = 'Serial,Instrument,Finish,THD,Variance,Destination,Status,Value\n';
    const csvBody = filteredRows
      .map((r) => `${r.serial},"${r.instrument}","${r.finish}",${r.thd},${r.variance},"${r.destination}",${r.status},${r.value}`)
      .join('\n');
    const blob = new Blob([csvHeader + csvBody], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `mh-technologies-${periodKey}-ledger.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 1800);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#0f0f10] border-r border-[#ededed]/[0.08] px-3 py-4 text-left select-none">
      {/* Brand Header */}
      <div className="px-2 pb-4 border-b border-[#ededed]/[0.08] flex items-center justify-between">
        <div>
          <div className="text-[15px] font-medium text-[#ededed] tracking-tight">
            MH Technologies
          </div>
          <div className="text-xs text-[#85858b]">
            Copenhagen Lab
          </div>
        </div>
        <button
          onClick={() => setMobileSidebarOpen(false)}
          className="lg:hidden p-1 text-[#85858b] hover:text-[#ededed]"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto pt-2">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="px-2 mt-6 mb-2 text-xs text-[#85858b]">
              {group.label}
            </div>
            <div className="flex flex-col gap-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveNav(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    className={`h-9 px-2.5 rounded-lg flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c59b4b] ${
                      isActive
                        ? 'bg-[#232325] text-[#ededed] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] font-medium'
                        : 'text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#19191b]'
                    }`}
                  >
                    <span className="w-4 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 stroke-[1.5]" />
                    </span>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Lab Status & Storefront Link */}
      <div className="pt-4 border-t border-[#ededed]/[0.08] space-y-2">
        <div className="px-2.5 py-2 rounded-lg bg-[#141415] border border-[#ededed]/[0.06] flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-[#a1a1a6]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c59b4b]"></span>
            <span>Calibration bench</span>
          </div>
          <span className="font-mono-nums text-[#85858b]">±0.2 dB</span>
        </div>

        <button
          onClick={onBackToStore}
          className="w-full h-9 px-2.5 rounded-lg flex items-center gap-2.5 text-[13px] text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#19191b] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
          <span>Return to storefront</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[248px] shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/60"
          ></div>
          <div className="relative w-[248px] h-full z-10">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar (56px) */}
        <header className="h-14 border-b border-[#ededed]/[0.08] bg-[#141415] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#19191b]"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h1 className="text-[15px] font-medium text-[#ededed] font-sans">
              Batch 04 overview
            </h1>
            <span className="hidden sm:inline text-xs text-[#85858b] font-mono-nums">
              {periodData.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Period Switcher */}
            <div className="flex items-center bg-[#19191b] border border-[#ededed]/[0.08] rounded-lg p-0.5">
              {Object.entries(DASHBOARD_PERIODS).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => setPeriodKey(key)}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                    periodKey === key
                      ? 'bg-[#232325] text-[#ededed]'
                      : 'text-[#85858b] hover:text-[#ededed]'
                  }`}
                >
                  {info.label}
                </button>
              ))}
            </div>

            {/* Export CSV Button */}
            <button
              onClick={handleExport}
              className="h-8 px-3 rounded-lg bg-[#ededed] hover:bg-white text-[#141415] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {exported ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Exported</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Export ledger</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Fluid Content */}
        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 text-left">
          
          {/* Row 1: 4 Compact Stat Cards (Numbers only) */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {periodData.kpis.map((kpi) => (
              <div
                key={kpi.id}
                className="bg-[#19191b] border border-[#ededed]/[0.08] rounded-xl p-5 flex flex-col justify-between gap-3"
              >
                <div className="text-[13px] text-[#a1a1a6]">
                  {kpi.label}
                </div>
                <div className="text-[28px] leading-none font-medium text-[#ededed] font-mono-nums">
                  {kpi.value}
                </div>
                <div className="text-xs text-[#4cc38a] font-mono-nums">
                  {kpi.change}
                </div>
              </div>
            ))}
          </section>

          {/* Row 2: Main Chart (2/3) + Ranked Share List (1/3) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Main Trend Chart */}
            <div className="lg:col-span-8 bg-[#19191b] border border-[#ededed]/[0.08] rounded-xl p-5 flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-[15px] font-medium text-[#ededed] font-sans">
                    Allocation revenue pace
                  </h2>
                  <p className="text-xs text-[#85858b] mt-0.5">
                    Batch 04 cumulative dispatch compared to Batch 03
                  </p>
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 text-xs text-[#a1a1a6]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-0.5 bg-[#c59b4b]"></span>
                    <span>Batch 04</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-0.5 bg-[#85858b]"></span>
                    <span>Batch 03</span>
                  </div>
                </div>
              </div>

              {/* SVG Chart (approx 300px tall) */}
              <div className="relative w-full h-[280px]">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="w-full h-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  {/* Horizontal Gridlines */}
                  {gridTicks.map((tick, i) => {
                    const y = getY(tick);
                    return (
                      <g key={i}>
                        <line
                          x1={padLeft}
                          y1={y}
                          x2={chartWidth - padRight}
                          y2={y}
                          stroke="rgba(237, 237, 237, 0.06)"
                          strokeWidth="1"
                        />
                        <text
                          x={padLeft - 10}
                          y={y + 4}
                          textAnchor="end"
                          fill="#85858b"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          ${Math.round(tick / 1000)}k
                        </text>
                      </g>
                    );
                  })}

                  {/* Batch 03 Neutral Line */}
                  <path
                    d={buildPath('batch03')}
                    fill="none"
                    stroke="#85858b"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Batch 04 Accent Line */}
                  <path
                    d={buildPath('batch04')}
                    fill="none"
                    stroke="#c59b4b"
                    strokeWidth="2"
                  />

                  {/* Interactive Data Points */}
                  {periodData.series.map((d, idx) => {
                    const cx = getX(idx);
                    const cy = getY(d.batch04);
                    const isHovered = hoveredPointIndex === idx;
                    return (
                      <g key={d.label}>
                        <text
                          x={cx}
                          y={chartHeight - 8}
                          textAnchor="middle"
                          fill="#85858b"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {d.label}
                        </text>

                        {isHovered && (
                          <line
                            x1={cx}
                            y1={padTop}
                            x2={cx}
                            y2={padTop + plotH}
                            stroke="rgba(237, 237, 237, 0.14)"
                            strokeWidth="1"
                          />
                        )}

                        <circle
                          cx={cx}
                          cy={cy}
                          r={isHovered ? 5 : 3}
                          fill="#c59b4b"
                          stroke="#19191b"
                          strokeWidth="2"
                        />

                        {/* Invisible hover hit area */}
                        <rect
                          x={cx - 24}
                          y={padTop}
                          width="48"
                          height={plotH}
                          fill="transparent"
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredPointIndex(idx)}
                          onMouseLeave={() => setHoveredPointIndex(null)}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Hover Readout */}
                {hoveredPointIndex !== null && (
                  <div className="absolute top-2 right-4 bg-[#232325] border border-[#ededed]/10 rounded-lg px-3 py-2 text-xs font-mono-nums space-y-1 pointer-events-none">
                    <div className="text-[#ededed] font-medium">
                      {periodData.series[hoveredPointIndex].label}
                    </div>
                    <div className="text-[#c59b4b]">
                      Batch 04: ${periodData.series[hoveredPointIndex].batch04.toLocaleString()}
                    </div>
                    <div className="text-[#a1a1a6]">
                      Batch 03: ${periodData.series[hoveredPointIndex].batch03.toLocaleString()}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Secondary Block: Share by Instrument */}
            <div className="lg:col-span-4 bg-[#19191b] border border-[#ededed]/[0.08] rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h2 className="text-[15px] font-medium text-[#ededed] font-sans">
                  Share by instrument
                </h2>
                <p className="text-xs text-[#85858b] mt-0.5">
                  Revenue distribution across Batch 04
                </p>
              </div>

              <div className="space-y-4 my-6">
                {INSTRUMENT_SHARE.map((item) => (
                  <div key={item.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#ededed] truncate pr-2">{item.name}</span>
                      <span className="font-mono-nums text-[#a1a1a6] shrink-0">
                        {item.revenue}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#232325] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          item.isLead ? 'bg-[#c59b4b]' : 'bg-[#85858b]'
                        }`}
                        style={{ width: `${item.share}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#85858b] font-mono-nums">
                      <span>{item.units} units</span>
                      <span>{item.share}%</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#ededed]/[0.06] flex items-center justify-between text-xs text-[#85858b]">
                <span>Lead system</span>
                <span className="text-[#ededed] font-mono-nums">MH Studio 01 (50%)</span>
              </div>
            </div>

          </section>

          {/* Row 3: Serialized Unit Ledger Table */}
          <section className="bg-[#19191b] border border-[#ededed]/[0.08] rounded-xl overflow-hidden">
            
            {/* Table Toolbar */}
            <div className="p-5 border-b border-[#ededed]/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-[15px] font-medium text-[#ededed] font-sans">
                  Serialized unit ledger
                </h2>
                <p className="text-xs text-[#85858b] mt-0.5">
                  Selected unit {selectedUnit.serial} calibrated by {selectedUnit.calibratedBy} at {selectedUnit.variance} channel variance
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Search */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#85858b] absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search serial or city"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-8 bg-[#232325] border border-[#ededed]/[0.08] rounded-lg pl-8 pr-3 text-xs text-[#ededed] placeholder-[#85858b] focus:outline-none focus:border-[#ededed]/25"
                  />
                </div>

                {/* Status Filter */}
                <div className="flex items-center gap-1 bg-[#141415] border border-[#ededed]/[0.08] rounded-lg p-0.5">
                  {['All', 'Calibrated', 'In transit', 'Audition'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                        statusFilter === status
                          ? 'bg-[#232325] text-[#ededed]'
                          : 'text-[#85858b] hover:text-[#ededed]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#ededed]/[0.08] text-xs text-[#85858b] bg-[#141415]/60">
                    <th className="py-3 px-5 font-normal">Serial</th>
                    <th className="py-3 px-4 font-normal">Instrument</th>
                    <th className="py-3 px-4 font-normal hidden sm:table-cell">Finish</th>
                    <th className="py-3 px-4 font-normal text-right">THD</th>
                    <th className="py-3 px-4 font-normal text-right hidden md:table-cell">Variance</th>
                    <th className="py-3 px-4 font-normal hidden lg:table-cell">Destination</th>
                    <th className="py-3 px-4 font-normal">Status</th>
                    <th className="py-3 px-5 font-normal text-right">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ededed]/[0.06] text-[13px]">
                  {filteredRows.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-10 text-center text-xs text-[#85858b]">
                        No serialized units match your filter
                      </td>
                    </tr>
                  ) : (
                    filteredRows.map((row) => {
                      const isSelected = selectedSerial === row.serial;
                      return (
                        <tr
                          key={row.serial}
                          tabIndex={0}
                          onClick={() => setSelectedSerial(row.serial)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedSerial(row.serial);
                            }
                          }}
                          className={`cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c59b4b] ${
                            isSelected
                              ? 'bg-[#232325] shadow-[inset_2px_0_0_#c59b4b]'
                              : 'hover:bg-[#232325]/50'
                          }`}
                        >
                          <td className="py-3 px-5 font-mono-nums text-xs text-[#ededed]">
                            {row.serial}
                          </td>
                          <td className="py-3 px-4 text-[#ededed]">
                            {row.instrument}
                          </td>
                          <td className="py-3 px-4 text-[#a1a1a6] hidden sm:table-cell">
                            {row.finish}
                          </td>
                          <td className="py-3 px-4 text-right font-mono-nums text-[#a1a1a6]">
                            {row.thd}
                          </td>
                          <td className="py-3 px-4 text-right font-mono-nums text-[#a1a1a6] hidden md:table-cell">
                            {row.variance}
                          </td>
                          <td className="py-3 px-4 text-[#a1a1a6] hidden lg:table-cell">
                            {row.destination}
                          </td>
                          <td className="py-3 px-4">
                            <span className="inline-flex items-center gap-1.5 text-xs text-[#a1a1a6]">
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  row.status === 'Calibrated'
                                    ? 'bg-[#4cc38a]'
                                    : row.status === 'Audition'
                                    ? 'bg-[#c59b4b]'
                                    : 'bg-[#85858b]'
                                }`}
                              ></span>
                              <span>{row.status}</span>
                            </span>
                          </td>
                          <td className="py-3 px-5 text-right font-mono-nums text-[#ededed]">
                            {row.value}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

          </section>

        </main>
      </div>
    </div>
  );
}
