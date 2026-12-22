import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info } from 'lucide-react';
import './InfoModal.css';

interface InfoModalProps {
  open: boolean;
  title: string;
  body: string;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ open, title, body, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div className="modal-title-wrap">
                <span className="modal-icon">
                  <Info size={16} />
                </span>
                <h3 id="modal-title" className="modal-title">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close dialog"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>
            <p className="modal-body">{body}</p>
            <div className="modal-actions">
              <button type="button" className="modal-btn" onClick={onClose}>
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
