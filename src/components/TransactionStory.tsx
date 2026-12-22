import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Package,
  BookOpen,
  CheckCircle2,
  BarChart3,
  Play,
  RotateCcw,
  ArrowRight,
} from 'lucide-react';
import { SAMPLE_TRANSACTION, formatINR } from '../data/businessData';
import { AnimatedNumber } from './AnimatedNumber';
import './TransactionStory.css';

interface TransactionStoryProps {
  playTrigger: number;
}

const STEPS = [
  { id: 1, label: 'Invoice', title: 'Create GST invoice', caption: '5 × SV-40 billed to Kaveri Precision Tools with 12% GST split.' },
  { id: 2, label: 'Inventory', title: 'Inventory updates', caption: 'Stock deducts immediately from 120 units to 115 units.' },
  { id: 3, label: 'Ledger', title: 'Customer ledger posts', caption: 'Receivable balance rises by ₹24,500 on the double-entry ledger.' },
  { id: 4, label: 'Payment', title: 'Payment received', caption: 'NEFT receipt settles the invoice and restores the balance.' },
  { id: 5, label: 'Insights', title: 'Financials in sync', caption: 'Sales, GST liability, bank balance, and reports update together.' },
];

export const TransactionStory: React.FC<TransactionStoryProps> = ({ playTrigger }) => {
  const [step, setStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);

  const stopPlayback = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  };

  const runSequence = () => {
    stopPlayback();
    setStep(1);
    setIsPlaying(true);
    let current = 1;
    timerRef.current = window.setInterval(() => {
      current += 1;
      if (current > 5) {
        stopPlayback();
        return;
      }
      setStep(current);
    }, 1500);
  };

  useEffect(() => {
    if (playTrigger > 0) {
      runSequence();
    }
    return () => stopPlayback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playTrigger]);

  // Derived accounting state — mathematically exact at every step
  const invoicePosted = step >= 1;
  const stockCount = step >= 2 ? SAMPLE_TRANSACTION.stockAfter : SAMPLE_TRANSACTION.stockBefore;
  const receivable =
    step >= 4
      ? SAMPLE_TRANSACTION.priorReceivable
      : step >= 3
      ? SAMPLE_TRANSACTION.receivableWithInvoice
      : SAMPLE_TRANSACTION.priorReceivable;
  const paymentSettled = step >= 4;
  const salesValue = step >= 5 ? SAMPLE_TRANSACTION.salesAfter : SAMPLE_TRANSACTION.priorSales;
  const bankValue = step >= 4 ? SAMPLE_TRANSACTION.bankAfter : SAMPLE_TRANSACTION.priorBank;
  const gstDelta = step >= 3 ? SAMPLE_TRANSACTION.gstTotal : 0;

  return (
    <section
      id="transaction"
      className="tx-section"
      aria-labelledby="tx-heading"
    >
      <div className="container">
        <div className="tx-header">
          <div className="tx-header-copy">
            <h2 id="tx-heading" className="display-lg tx-title">
              One invoice.
              <br />
              Everything updates.
            </h2>
            <p className="lead tx-subtitle">
              See how a single transaction moves through your business.
            </p>
          </div>

          <div className="tx-controls">
            <button
              id="tx-play-btn"
              type="button"
              className="tx-btn-primary"
              onClick={runSequence}
            >
              <Play size={15} fill="currentColor" />
              <span>{isPlaying ? 'Playing sequence…' : 'Create a sample invoice'}</span>
            </button>
            <button
              id="tx-reset-btn"
              type="button"
              className="tx-btn-ghost"
              onClick={() => {
                stopPlayback();
                setStep(1);
              }}
              aria-label="Reset transaction demonstration"
            >
              <RotateCcw size={15} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Stepper Rail */}
        <div className="tx-stepper" role="tablist" aria-label="Transaction steps">
          {STEPS.map((s) => {
            const isActive = step === s.id;
            const isDone = step > s.id;
            return (
              <button
                key={s.id}
                id={`tx-step-${s.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tx-step-btn ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                onClick={() => {
                  stopPlayback();
                  setStep(s.id);
                }}
              >
                <span className="tx-step-num tabular">0{s.id}</span>
                <span className="tx-step-name">{s.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="tx-step-bar"
                    className="tx-step-active-bar"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Step Caption */}
        <div className="tx-caption-bar" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="tx-caption-inner"
            >
              <strong>{STEPS[step - 1].title}</strong>
              <ArrowRight size={14} className="tx-caption-arrow" />
              <span>{STEPS[step - 1].caption}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Single Continuous Connected Workspace */}
        <div className="tx-workspace">
          {/* Left: GST Invoice Source */}
          <div className={`tx-invoice-pane ${step === 1 ? 'is-focused' : ''}`}>
            <div className="tx-pane-head">
              <div className="tx-pane-title">
                <FileText size={16} />
                <span>Tax Invoice</span>
              </div>
              <span className={`tx-status-pill ${paymentSettled ? 'pill-teal' : 'pill-blue'}`}>
                {paymentSettled ? 'Paid' : invoicePosted ? 'Issued' : 'Draft'}
              </span>
            </div>

            <div className="tx-inv-meta">
              <div>
                <div className="tx-label">Invoice Number</div>
                <div className="tx-mono-val tabular">{SAMPLE_TRANSACTION.invoiceNo}</div>
              </div>
              <div className="tx-align-right">
                <div className="tx-label">Invoice Date</div>
                <div className="tx-mono-val">{SAMPLE_TRANSACTION.date}</div>
              </div>
            </div>

            <div className="tx-party-box">
              <div className="tx-label">Bill To</div>
              <div className="tx-party-name">{SAMPLE_TRANSACTION.customer}</div>
              <div className="tx-party-sub">
                GSTIN: <span className="tabular">{SAMPLE_TRANSACTION.customerGstin}</span> · {SAMPLE_TRANSACTION.customerCity}
              </div>
            </div>

            <div className="tx-line-items">
              <div className="tx-line-head">
                <span>Item &amp; HSN</span>
                <span>Qty × Rate</span>
                <span>Amount</span>
              </div>
              <div className="tx-line-row">
                <div>
                  <div className="tx-item-name">{SAMPLE_TRANSACTION.itemName}</div>
                  <div className="tx-item-hsn tabular">HSN {SAMPLE_TRANSACTION.hsn}</div>
                </div>
                <div className="tabular tx-muted">
                  {SAMPLE_TRANSACTION.qty} × ₹4,375
                </div>
                <div className="tabular tx-bold">{formatINR(SAMPLE_TRANSACTION.taxableValue)}</div>
              </div>
            </div>

            <div className="tx-totals">
              <div className="tx-total-row">
                <span>Taxable Value</span>
                <span className="tabular">{formatINR(SAMPLE_TRANSACTION.taxableValue, true)}</span>
              </div>
              <div className="tx-total-row">
                <span>CGST (6%)</span>
                <span className="tabular">{formatINR(SAMPLE_TRANSACTION.cgst, true)}</span>
              </div>
              <div className="tx-total-row">
                <span>SGST (6%)</span>
                <span className="tabular">{formatINR(SAMPLE_TRANSACTION.sgst, true)}</span>
              </div>
              <div className="tx-total-row is-grand">
                <span>Total Invoice Value</span>
                <span className="tabular">{formatINR(SAMPLE_TRANSACTION.invoiceTotal, true)}</span>
              </div>
            </div>
          </div>

          {/* Subtle Data Flow Connector Line (Desktop) */}
          <div className="tx-connector" aria-hidden="true">
            <div className="tx-connector-line">
              <motion.div
                className="tx-connector-pulse"
                animate={{
                  y: ['0%', '100%'],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </div>

          {/* Right: Connected Effects Grid */}
          <div className="tx-effects-col">
            {/* Inventory Effect */}
            <div className={`tx-effect-card ${step === 2 ? 'is-focused' : ''} ${step >= 2 ? 'is-updated' : ''}`}>
              <div className="tx-effect-head">
                <span className="tx-effect-icon icon-amber">
                  <Package size={15} />
                </span>
                <span className="tx-effect-label">Inventory · SV-40</span>
                {step >= 2 && <span className="tx-delta-chip chip-blue">−5 units</span>}
              </div>
              <div className="tx-effect-metric">
                <AnimatedNumber value={stockCount} formatter={(n) => `${Math.round(n)} units`} />
                <span className="tx-effect-sub">
                  {step >= 2 ? 'Updated from 120 units' : 'Available in Main Godown'}
                </span>
              </div>
              <div className="tx-stock-bar">
                <motion.div
                  className="tx-stock-fill"
                  animate={{ width: `${(stockCount / 140) * 100}%` }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>

            {/* Customer Ledger Effect */}
            <div className={`tx-effect-card ${step === 3 ? 'is-focused' : ''} ${step >= 3 ? 'is-updated' : ''}`}>
              <div className="tx-effect-head">
                <span className="tx-effect-icon icon-blue">
                  <BookOpen size={15} />
                </span>
                <span className="tx-effect-label">Customer Ledger · Receivable</span>
                {step === 3 && <span className="tx-delta-chip chip-amber">+₹24,500 Dr</span>}
                {step >= 4 && <span className="tx-delta-chip chip-teal">Settled</span>}
              </div>
              <div className="tx-effect-metric">
                <AnimatedNumber value={receivable} formatter={(n) => formatINR(Math.round(n))} />
                <span className="tx-effect-sub">
                  {step >= 4
                    ? 'Returned to ₹48,000 after NEFT receipt'
                    : step >= 3
                    ? 'Prior ₹48,000 + ₹24,500 invoice'
                    : 'Prior outstanding balance'}
                </span>
              </div>
            </div>

            {/* Payment Confirmation Effect */}
            <div className={`tx-effect-card ${step === 4 ? 'is-focused' : ''} ${paymentSettled ? 'is-settled' : ''}`}>
              <div className="tx-effect-head">
                <span className={`tx-effect-icon ${paymentSettled ? 'icon-teal' : 'icon-muted'}`}>
                  <CheckCircle2 size={15} />
                </span>
                <span className="tx-effect-label">Payment Receipt</span>
                {paymentSettled && <span className="tx-delta-chip chip-teal">Confirmed</span>}
              </div>
              <div className="tx-effect-metric">
                <span className={`tabular ${paymentSettled ? 'val-teal' : 'val-muted'}`}>
                  {paymentSettled ? '+₹24,500' : 'Awaiting payment'}
                </span>
                <span className="tx-effect-sub tabular">
                  {paymentSettled ? SAMPLE_TRANSACTION.paymentRef : 'Due 05 Jan 2027'}
                </span>
              </div>
            </div>

            {/* Financial Insights Effect */}
            <div className={`tx-effect-card tx-effect-wide ${step === 5 ? 'is-focused' : ''} ${step >= 5 ? 'is-updated' : ''}`}>
              <div className="tx-effect-head">
                <span className="tx-effect-icon icon-blue">
                  <BarChart3 size={15} />
                </span>
                <span className="tx-effect-label">Live Financial Impact</span>
                {step >= 5 && <span className="tx-delta-chip chip-teal">Synced</span>}
              </div>
              <div className="tx-impact-grid">
                <div>
                  <div className="tx-label">Sales (ex-GST)</div>
                  <div className="tx-impact-val">
                    <AnimatedNumber value={salesValue} formatter={(n) => formatINR(Math.round(n))} />
                  </div>
                </div>
                <div>
                  <div className="tx-label">Output GST</div>
                  <div className="tx-impact-val tabular">
                    {gstDelta > 0 ? `+${formatINR(gstDelta)}` : '₹0'}
                  </div>
                </div>
                <div>
                  <div className="tx-label">Bank Balance</div>
                  <div className="tx-impact-val val-teal">
                    <AnimatedNumber value={bankValue} formatter={(n) => formatINR(Math.round(n))} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sequence Conclusion */}
        <AnimatePresence>
          {step === 5 && (
            <motion.div
              className="tx-conclusion"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              Everything connected. <span>Automatically.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
