import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from 'qrcode';
import { X, Download, Link as LinkIcon, Check } from 'lucide-react';
import { CAFE_INFO } from '../config/cafeData';
import MioraMark from './MioraMark';

export default function TableQRModal({ isOpen, onClose }) {
  const defaultUrl = CAFE_INFO.liveMenuUrl || 'https://cafe-website-ygkl.onrender.com/#menu';

  const [menuUrl, setMenuUrl] = useState(defaultUrl);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const trimmed = menuUrl.trim() || defaultUrl;
    QRCode.toDataURL(trimmed, {
      width: 600,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#2B1B16',
        light: '#F8F3EA',
      },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [menuUrl, defaultUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(menuUrl.trim() || defaultUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      inputRef.current?.select();
    }
  };

  const handleDownloadCard = async () => {
    if (!qrDataUrl) return;
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 1600;
      const ctx = canvas.getContext('2d');

      // Cream paper background
      ctx.fillStyle = '#F8F3EA';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Outer Espresso border
      ctx.strokeStyle = '#2B1B16';
      ctx.lineWidth = 4;
      ctx.strokeRect(56, 56, 1088, 1488);

      // Inner Terracotta hairline border
      ctx.strokeStyle = '#A65332';
      ctx.lineWidth = 2;
      ctx.strokeRect(76, 76, 1048, 1448);

      // Top Eyebrow
      ctx.fillStyle = '#A65332';
      ctx.font = '600 22px Manrope, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('W E L C O M E   T O', 600, 178);

      // Brand Wordmark
      ctx.fillStyle = '#2B1B16';
      ctx.font = '600 92px Georgia, serif';
      ctx.fillText('MIORA CAFE', 600, 276);

      // Marigold accent rule
      ctx.fillStyle = '#C58B36';
      ctx.fillRect(500, 314, 200, 3);

      // Headline
      ctx.fillStyle = '#2B1B16';
      ctx.font = 'italic 52px Georgia, serif';
      ctx.fillText('Scan for Our Menu', 600, 404);

      // QR frame box
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(245, 456, 710, 710);
      ctx.strokeStyle = '#E9D8C3';
      ctx.lineWidth = 6;
      ctx.strokeRect(245, 456, 710, 710);

      // Draw crisp QR code
      const qrImg = new Image();
      qrImg.src = qrDataUrl;
      await new Promise((resolve, reject) => {
        qrImg.onload = resolve;
        qrImg.onerror = reject;
      });
      ctx.drawImage(qrImg, 275, 486, 650, 650);

      // Instructions below QR
      ctx.fillStyle = '#667052';
      ctx.font = '600 24px Manrope, sans-serif';
      ctx.fillText('POINT YOUR PHONE CAMERA AT THE CODE', 600, 1246);

      ctx.fillStyle = '#2B1B16';
      ctx.font = '400 28px Georgia, serif';
      ctx.fillText(CAFE_INFO.instagramHandle, 600, 1318);

      // Footer bar
      ctx.fillStyle = '#2B1B16';
      ctx.fillRect(76, 1384, 1048, 140);

      ctx.fillStyle = '#E9D8C3';
      ctx.font = '500 24px Manrope, sans-serif';
      ctx.fillText(
        `${CAFE_INFO.hours.days.toUpperCase()}  ·  ${CAFE_INFO.hours.time.toUpperCase()}`,
        600,
        1446
      );
      ctx.fillStyle = '#C58B36';
      ctx.font = '400 21px Manrope, sans-serif';
      ctx.fillText('PIMPRI COLONY, PCMC', 600, 1486);

      const link = document.createElement('a');
      link.download = 'miora-cafe-table-menu-qr.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1B16]/85 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="MIORA CAFE Table QR Code Generator"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-[#E9D8C3]/30 bg-[#F8F3EA] p-6 text-[#2B1B16] shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close QR generator"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center border border-[#2B1B16]/20 text-[#2B1B16] transition-colors hover:border-[#A65332] hover:bg-[#A65332] hover:text-[#F8F3EA] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-12">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A65332]">
                For Cafe Tables
              </p>
              <h3 className="mt-1 font-serif-editorial text-3xl font-medium text-[#2B1B16] sm:text-4xl">
                Printable Menu QR Card
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#2B1B16]/70 sm:text-sm">
                Once your site is published online, paste your live URL ending in{' '}
                <code className="bg-[#E9D8C3]/70 px-1.5 py-0.5 text-[11px] font-semibold text-[#2B1B16]">
                  /#menu
                </code>{' '}
                and download the high-resolution table card PNG to print.
              </p>
            </div>

            {/* URL Input */}
            <div className="mt-6">
              <label
                htmlFor="table-qr-url"
                className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#667052]"
              >
                Target Menu URL
              </label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <LinkIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2B1B16]/45" />
                  <input
                    id="table-qr-url"
                    ref={inputRef}
                    type="url"
                    value={menuUrl}
                    onChange={(e) => setMenuUrl(e.target.value)}
                    placeholder="https://mioracafe.in/#menu"
                    className="h-11 w-full border border-[#2B1B16]/25 bg-white pr-3 pl-9 text-sm text-[#2B1B16] focus:border-[#A65332] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 border border-[#2B1B16]/25 px-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2B1B16] transition-colors hover:border-[#2B1B16] hover:bg-[#2B1B16] hover:text-[#F8F3EA] cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#667052]" /> : null}
                  {copied ? 'Copied' : 'Copy Link'}
                </button>
              </div>
            </div>

            {/* Live Branded Table Card Preview */}
            <div className="mt-7 flex justify-center">
              <div className="w-full max-w-[300px] border-2 border-[#2B1B16] bg-[#F8F3EA] p-2 shadow-lg">
                <div className="flex flex-col items-center border border-[#A65332] px-5 pt-6 pb-5 text-center">
                  <MioraMark className="h-7 w-7 text-[#A65332]" strokeColor="currentColor" />
                  <p className="mt-2 font-serif-editorial text-2xl font-semibold tracking-[0.16em] text-[#2B1B16]">
                    MIORA CAFE
                  </p>
                  <span className="mt-2 h-px w-14 bg-[#C58B36]" />
                  <p className="mt-3 font-serif-editorial text-lg italic text-[#2B1B16]">
                    Scan for Our Menu
                  </p>

                  <div className="mt-4 border border-[#E9D8C3] bg-white p-2.5">
                    {qrDataUrl && (
                      <img
                        src={qrDataUrl}
                        alt="QR code linking directly to MIORA CAFE menu section"
                        className="h-44 w-44 object-contain"
                      />
                    )}
                  </div>

                  <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#667052]">
                    Open Camera &amp; Point
                  </p>
                  <p className="mt-1 font-serif-editorial text-sm text-[#2B1B16]/80">
                    {CAFE_INFO.instagramHandle}
                  </p>
                </div>
                <div className="mt-2 bg-[#2B1B16] px-3 py-2.5 text-center">
                  <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#E9D8C3]">
                    {CAFE_INFO.hours.days} · {CAFE_INFO.hours.time}
                  </p>
                </div>
              </div>
            </div>

            {/* Download Action */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleDownloadCard}
                disabled={downloading || !qrDataUrl}
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-[#A65332] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F8F3EA] transition-colors hover:bg-[#884023] disabled:opacity-60 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                {downloading ? 'Preparing PNG…' : 'Download Print Card (PNG)'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
