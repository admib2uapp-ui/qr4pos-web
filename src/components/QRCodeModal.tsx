import { GlassCard } from "@/components/GlassCard";
import { X, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from "@/lib/supabase";
import { generateLankaQRPayload, generateReferenceNumber } from "@/lib/lankaQrGenerator";
import QRCode from "qrcode";

const LANKAQR_LOGO = "/lankaqr.png";

interface AdminConfig {
  admin_merchant_id: string;
  admin_bank_code: string;
  admin_terminal_id: string;
  admin_merchant_name: string;
  admin_merchant_city: string;
  daily_fee_amount: string;
}

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  merchantId: string;
}

async function generateQRWithLogo(payload: string, logoSrc: string): Promise<string> {
  const qrSize = 300;
  const canvas = document.createElement('canvas');
  canvas.width = qrSize;
  canvas.height = qrSize;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  await QRCode.toCanvas(canvas, payload, {
    width: qrSize,
    margin: 2,
    color: {
      dark: '#000000',
      light: '#ffffff',
    },
    errorCorrectionLevel: 'H',
  });

  return new Promise((resolve, reject) => {
    const logo = new Image();
    logo.crossOrigin = 'anonymous';
    logo.onload = () => {
      const logoSize = qrSize * 0.2;
      const logoX = (qrSize - logoSize) / 2;
      const logoY = (qrSize - logoSize) / 2;

      const padding = 8;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(logoX - padding, logoY - padding, logoSize + padding * 2, logoSize + padding * 2);

      ctx.drawImage(logo, logoX, logoY, logoSize, logoSize);

      resolve(canvas.toDataURL('image/png'));
    };
    logo.onerror = () => reject(new Error('Failed to load logo'));
    logo.src = logoSrc;
  });
}

export function QRCodeModal({ isOpen, onClose, merchantId }: QRCodeModalProps) {
  const { t } = useTranslation();
  const [adminConfig, setAdminConfig] = useState<AdminConfig | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [referenceNumber, setReferenceNumber] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const fetchConfig = async () => {
      setLoading(true);
      setError(null);

      try {
        const { data, error: fetchError } = await supabase
          .from('admin_config')
          .select('*')
          .single();

        if (fetchError) {
          setError(fetchError.message);
          setLoading(false);
          return;
        }

        setAdminConfig(data);
      } catch {
        setError("Failed to load config");
        setLoading(false);
      }
    };

    fetchConfig();
  }, [isOpen]);

  useEffect(() => {
    if (!adminConfig || !merchantId) return;

    const ref = generateReferenceNumber(merchantId);
    setReferenceNumber(ref);

    const payload = generateLankaQRPayload({
      merchantId: adminConfig.admin_merchant_id,
      bankCode: adminConfig.admin_bank_code,
      terminalId: adminConfig.admin_terminal_id,
      merchantName: adminConfig.admin_merchant_name,
      merchantCity: adminConfig.admin_merchant_city,
      amount: adminConfig.daily_fee_amount,
      referenceNumber: ref,
    });

    generateQRWithLogo(payload, LANKAQR_LOGO)
      .then((url) => {
        setQrDataUrl(url);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to generate QR code");
        setLoading(false);
      });
  }, [adminConfig, merchantId]);

  const handleDownload = () => {
    if (!qrDataUrl) return;

    const link = document.createElement('a');
    link.download = `qr-payment-${referenceNumber}.png`;
    link.href = qrDataUrl;
    link.click();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <GlassCard className="w-full max-w-md p-6 bg-[#001a33] border-white/20">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">{t('dashboard.daily_settlement')}</h3>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-red-400 text-center py-8">{error}</div>
        )}

        {!loading && !error && qrDataUrl && (
          <div className="flex flex-col items-center">
            <div className="bg-white p-4 rounded-xl mb-4">
              <img src={qrDataUrl} alt="QR Code" className="w-64 h-64" />
            </div>

            <div className="w-full space-y-2 mb-4 text-sm">
              <div className="flex justify-between text-white/60">
                <span>{t('dashboard.table.amount')}:</span>
                <span className="text-white font-bold">LKR {adminConfig?.daily_fee_amount}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>{t('dashboard.table.reference')}:</span>
                <span className="text-white font-mono">{referenceNumber}</span>
              </div>
            </div>

            <button
              onClick={handleDownload}
              className="w-full py-3 rounded-xl bg-[#0055FF] hover:bg-[#0044cc] text-white font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Download className="w-5 h-5" /> {t('dashboard.download_report')}
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
