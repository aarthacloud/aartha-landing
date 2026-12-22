import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FINANCIAL_PERIODS, PeriodKey, formatINR } from '../data/businessData';
import { AnimatedNumber } from './AnimatedNumber';
import financialEnvWebp from '../assets/financial-env.webp';
import './FinancialClarity.css';

const PERIOD_KEYS: { key: PeriodKey; label: string }[] = [
  { key: 'month', label: 'Month' },
  { key: 'quarter', label: 'Quarter' },
  { key: 'year', label: 'Year' },
];

const CHART_W = 960;
const CHART_H = 310;
const PAD_L = 56;
const PAD_R = 28;
const PAD_T = 28;
const PAD_B = 42;

const smoothLine = (coords: { x: number; y: number }[]) =>
  coords
    .map((c, i) => {
      if (i === 0) return `M ${c.x} ${c.y}`;
      const prev = coords[i - 1];
      const cx = (prev.x + c.x) / 2;
      return `C ${cx} ${prev.y}, ${cx} ${c.y}, ${c.x} ${c.y}`;
    })
    .join(' ');

export const FinancialClarity: React.FC = () => {
  const [period, setPeriod] = useState<PeriodKey>('quarter');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const dataset = FINANCIAL_PERIODS[period];
  const points = dataset.points;
  const maxVal = Math.max(...points.map((p) => p.revenue)) * 1.12;

  const plotW = CHART_W - PAD_L - PAD_R;
  const plotH = CHART_H - PAD_T - PAD_B;

  const mapX = (i: number) =>
    points.length === 1 ? PAD_L + plotW / 2 : PAD_L + (i / (points.length - 1)) * plotW;
  const mapY = (v: number) => PAD_T + plotH - (v / maxVal) * plotH;

  const revCoords = points.map((p, i) => ({ x: mapX(i), y: mapY(p.revenue) }));
  const cashCoords = points.map((p, i) => ({ x: mapX(i), y: mapY(p.cashFlow) }));
  const expCoords = points.map((p, i) => ({ x: mapX(i), y: mapY(p.expenses) }));

  const revPath = smoothLine(revCoords);
  const cashPath = smoothLine(cashCoords);
  const expPath = smoothLine(expCoords);
  const revArea = `${revPath} L ${mapX(points.length - 1)} ${PAD_T + plotH} L ${mapX(0)} ${PAD_T + plotH} Z`;
  const cashArea = `${cashPath} L ${mapX(points.length - 1)} ${PAD_T + plotH} L ${mapX(0)} ${PAD_T + plotH} Z`;

  const activeIdx = hoverIdx !== null && hoverIdx < points.length ? hoverIdx : points.length - 1;
  const activePoint = points[activeIdx];

  const handleSvgPointerMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    const svgX = xRatio * CHART_W;
    let closest = 0;
    let minDist = Infinity;
    points.forEach((_, i) => {
      const d = Math.abs(mapX(i) - svgX);
      if (d < minDist) {
        minDist = d;
        closest = i;
      }
    });
    setHoverIdx(closest);
  };

  return (
    <section
      id="insights"
      className="fc-section"
      aria-labelledby="fc-heading"
    >
      {/* Atmospheric Optical Glass Background */}
      <div className="fc-bg-wrap" aria-hidden="true">
        <img
          src={financialEnvWebp}
          alt=""
          className="fc-bg-img"
          decoding="async"
        />
        <div className="fc-bg-overlay" />
      </div>

      <div className="container fc-inner">
        <div className="fc-header">
          <div>
            <h2 id="fc-heading" className="display-lg fc-title">
              See the bigger picture.
            </h2>
            <p className="lead fc-subtitle">
              Understand where your money moves and how your business grows.
            </p>
          </div>

          <div className="fc-period-switch" role="tablist" aria-label="Reporting period">
            {PERIOD_KEYS.map(({ key, label }) => {
              const active = key === period;
              return (
                <button
                  key={key}
                  id={`fc-period-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`fc-period-btn ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    setPeriod(key);
                    setHoverIdx(null);
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="fc-period-pill"
                      className="fc-period-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="fc-period-label">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary Metric Rail */}
        <div className="fc-summary-grid">
          <div className="fc-metric">
            <span className="fc-metric-label">
              <i className="fc-dot dot-blue" /> Total Revenue ({dataset.label})
            </span>
            <div className="fc-metric-val">
              <AnimatedNumber value={dataset.summary.revenue} formatter={(n) => formatINR(Math.round(n))} />
            </div>
          </div>

          <div className="fc-metric">
            <span className="fc-metric-label">
              <i className="fc-dot dot-slate" /> Operating Expenses
            </span>
            <div className="fc-metric-val fc-val-muted">
              <AnimatedNumber value={dataset.summary.expenses} formatter={(n) => formatINR(Math.round(n))} />
            </div>
          </div>

          <div className="fc-metric">
            <span className="fc-metric-label">
              <i className="fc-dot dot-teal" /> Net Cash Flow
            </span>
            <div className="fc-metric-val fc-val-teal">
              <AnimatedNumber value={dataset.summary.netCashFlow} formatter={(n) => formatINR(Math.round(n))} />
            </div>
          </div>

          <div className="fc-metric">
            <span className="fc-metric-label">Outstanding Receivables</span>
            <div className="fc-metric-val">
              <AnimatedNumber value={dataset.summary.receivables} formatter={(n) => formatINR(Math.round(n))} />
            </div>
          </div>
        </div>

        {/* Expansive Interactive SVG Chart */}
        <div className="fc-chart-stage">
          <div className="fc-svg-scroll">
            <svg
              viewBox={`0 0 ${CHART_W} ${CHART_H}`}
              className="fc-svg"
              role="img"
              aria-label={`Interactive financial chart for ${dataset.label} showing revenue, expenses, and net cash flow`}
              onMouseMove={handleSvgPointerMove}
              onMouseLeave={() => setHoverIdx(null)}
            >
            <defs>
              <linearGradient id="fcRevArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#449BFF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#449BFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="fcCashArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#35D4B4" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#35D4B4" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid Lines & Y-axis ticks */}
            {[0, 0.33, 0.66, 1].map((t) => {
              const y = PAD_T + plotH - t * plotH;
              const val = Math.round((maxVal * t) / 1000);
              return (
                <g key={t}>
                  <line
                    x1={PAD_L}
                    x2={CHART_W - PAD_R}
                    y1={y}
                    y2={y}
                    stroke="rgba(185, 218, 255, 0.12)"
                    strokeDasharray={t === 0 ? undefined : '4 6'}
                  />
                  <text
                    x={PAD_L - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill="rgba(185, 218, 255, 0.62)"
                    fontSize="13"
                    fontFamily="Geist Mono, monospace"
                  >
                    ₹{val}k
                  </text>
                </g>
              );
            })}

            {/* Areas */}
            <motion.path
              key={`ra-${period}`}
              d={revArea}
              fill="url(#fcRevArea)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />
            <motion.path
              key={`ca-${period}`}
              d={cashArea}
              fill="url(#fcCashArea)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />

            {/* Curves */}
            <motion.path
              key={`rp-${period}`}
              d={revPath}
              fill="none"
              stroke="#449BFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              key={`cp-${period}`}
              d={cashPath}
              fill="none"
              stroke="#35D4B4"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              key={`ep-${period}`}
              d={expPath}
              fill="none"
              stroke="rgba(185, 218, 255, 0.45)"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Active Crosshair */}
            <line
              x1={mapX(activeIdx)}
              x2={mapX(activeIdx)}
              y1={PAD_T}
              y2={PAD_T + plotH}
              stroke="rgba(185, 218, 255, 0.35)"
              strokeWidth="1"
            />
            <circle cx={mapX(activeIdx)} cy={mapY(activePoint.revenue)} r="6" fill="#080F1C" stroke="#449BFF" strokeWidth="2.5" />
            <circle cx={mapX(activeIdx)} cy={mapY(activePoint.cashFlow)} r="5.5" fill="#080F1C" stroke="#35D4B4" strokeWidth="2.5" />
            <circle cx={mapX(activeIdx)} cy={mapY(activePoint.expenses)} r="4" fill="#B9DAFF" opacity="0.8" />

            {/* X-axis Labels */}
            {points.map((p, i) => (
              <text
                key={p.label}
                x={mapX(i)}
                y={CHART_H - 12}
                textAnchor="middle"
                fill={i === activeIdx ? '#FFFFFF' : 'rgba(185, 218, 255, 0.56)'}
                fontSize="14"
                fontWeight={i === activeIdx ? '600' : '400'}
                fontFamily="Inter, sans-serif"
              >
                {p.label}
              </text>
            ))}
          </svg>
          </div>

          {/* Contextual Scrub Readout */}
          <div className="fc-readout" aria-live="polite">
            <span className="fc-readout-period">{activePoint.label}</span>
            <span>
              Revenue <strong className="tabular fc-blue">{formatINR(activePoint.revenue)}</strong>
            </span>
            <span>
              Expenses <strong className="tabular">{formatINR(activePoint.expenses)}</strong>
            </span>
            <span>
              Cash Flow <strong className="tabular fc-teal">{formatINR(activePoint.cashFlow)}</strong>
            </span>
            <span>
              Receivables <strong className="tabular">{formatINR(activePoint.receivables)}</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
