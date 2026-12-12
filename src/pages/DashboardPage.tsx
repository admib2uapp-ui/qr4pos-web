import { GlassCard } from "@/components/GlassCard";
import { Navbar } from "@/components/Navbar";
import { QRCodeModal } from "@/components/QRCodeModal";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownLeft, ArrowUpRight, Calendar, CheckCircle, Clock, CreditCard, Download, Filter, MessageCircle, Printer, Search, Share2, X, AlertCircle, Ticket } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/context/AuthContext";
import { supabase, Transaction } from "@/lib/supabase";
import { SITE_CONFIG } from "@/lib/constants";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const logoImage = "/logo.jpeg";

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedTxn, setExpandedTxn] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [disputeTxn, setDisputeTxn] = useState<Transaction | null>(null);
  const [disputeReason, setDisputeReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [openTicketIds, setOpenTicketIds] = useState<Set<string>>(new Set());
  const [openTicketReasons, setOpenTicketReasons] = useState<Map<string, string>>(new Map());
  const { t, i18n } = useTranslation();
  const { merchant, merchantLoading } = useAuth();

  useEffect(() => {
    if (merchantLoading) return;
    if (!merchant) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const fetchTransactions = async () => {
      const { data, error: fetchError } = await supabase
        .from('transactions')
        .select('*')
        .eq('merchant_id', merchant.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (fetchError) {
        setError(fetchError.message);
      } else {
        setTransactions(data || []);
      }
      setLoading(false);
    };

    fetchTransactions();

    const channel = supabase
      .channel('transactions-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'transactions',
          filter: `merchant_id=eq.${merchant.id}`
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setTransactions(prev => [payload.new as Transaction, ...prev].slice(0, 50));
          } else if (payload.eventType === 'UPDATE') {
            setTransactions(prev => prev.map(t => t.id === payload.new.id ? payload.new as Transaction : t));
          } else if (payload.eventType === 'DELETE') {
            setTransactions(prev => prev.filter(t => t.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [merchant, merchantLoading]);

  useEffect(() => {
    if (!merchant) return;

    const fetchOpenTickets = async () => {
      const { data } = await supabase
        .from('helpdesk_tickets')
        .select('transaction_id, reason')
        .eq('merchant_id', merchant.id)
        .eq('status', 'open');
      
      if (data) {
        const ids = new Set<string>();
        const reasons = new Map<string, string>();
        data.forEach(t => {
          if (t.transaction_id) {
            ids.add(t.transaction_id);
            if (t.reason) {
              reasons.set(t.transaction_id, t.reason);
            }
          }
        });
        setOpenTicketIds(ids);
        setOpenTicketReasons(reasons);
      }
    };

    fetchOpenTickets();

    const channel = supabase
      .channel('helpdesk-tickets-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'helpdesk_tickets',
          filter: `merchant_id=eq.${merchant.id}`
        },
        (payload) => {
          if (payload.eventType === 'INSERT' && payload.new.status === 'open') {
            setOpenTicketIds(prev => {
              const newSet = new Set(prev);
              if (payload.new.transaction_id) {
                newSet.add(payload.new.transaction_id);
              }
              return newSet;
            });
            setOpenTicketReasons(prev => {
              const newMap = new Map(prev);
              if (payload.new.transaction_id && payload.new.reason) {
                newMap.set(payload.new.transaction_id, payload.new.reason);
              }
              return newMap;
            });
          } else if (payload.eventType === 'UPDATE') {
            const newStatus = payload.new.status;
            const txnId = payload.new.transaction_id;
            if (txnId) {
              setOpenTicketIds(prev => {
                const newSet = new Set(prev);
                if (newStatus === 'open') {
                  newSet.add(txnId);
                } else {
                  newSet.delete(txnId);
                }
                return newSet;
              });
              setOpenTicketReasons(prev => {
                const newMap = new Map(prev);
                if (newStatus === 'open' && payload.new.reason) {
                  newMap.set(txnId, payload.new.reason);
                } else {
                  newMap.delete(txnId);
                }
                return newMap;
              });
            }
          } else if (payload.eventType === 'DELETE') {
            setOpenTicketIds(prev => {
              const newSet = new Set(prev);
              if (payload.old.transaction_id) {
                newSet.delete(payload.old.transaction_id);
              }
              return newSet;
            });
            setOpenTicketReasons(prev => {
              const newMap = new Map(prev);
              if (payload.old.transaction_id) {
                newMap.delete(payload.old.transaction_id);
              }
              return newMap;
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [merchant]);

  const filteredTransactions = transactions.filter(t => 
    t.reference_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (t.local_id?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
  );

  const handleStatusClick = (e: React.MouseEvent, txn: Transaction) => {
    e.stopPropagation();
    if (txn.tag === 'STATIC') return;
    setDisputeTxn(txn);
    const existingReason = openTicketReasons.get(txn.id);
    if (existingReason) {
      setDisputeReason(existingReason);
    } else {
      setDisputeReason("");
    }
  };

  const handlePrint = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.print();
  };

  const handleWhatsAppShare = (e: React.MouseEvent, txn: Transaction, isDispute = false) => {
    e.stopPropagation();
    const text = isDispute 
      ? `Dispute for Transaction ${txn.reference_no}. Amount: LKR ${txn.amount}. Date: ${new Date(txn.created_at).toLocaleDateString()}. Please investigate.`
      : `Transaction Details: ${txn.reference_no}. Amount: LKR ${txn.amount}. Status: ${txn.status}.`;
    
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleHelpdeskShare = (e: React.MouseEvent, txn: Transaction) => {
    e.stopPropagation();
    const helpdeskNumber = SITE_CONFIG.whatsappNumber;
    const text = `Helpdesk Request: Issue with Transaction ${txn.reference_no}. Amount: LKR ${txn.amount}. Please assist.`;
    const url = `https://wa.me/${helpdeskNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleSubmitToHelpdesk = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!disputeTxn || !merchant) return;
    
    if (!disputeReason.trim()) {
      alert("Please enter a reason for the dispute.");
      return;
    }
    
    setSubmitting(true);
    
    try {
      const { error: insertError } = await supabase
        .from('helpdesk_tickets')
        .insert({
          merchant_id: merchant.id,
          transaction_id: disputeTxn.id,
          ticket_type: 'dispute',
          reason: disputeReason.trim(),
        });
      
      if (insertError) {
        alert(`Failed to submit ticket: ${insertError.message}`);
      } else {
        alert("Ticket submitted to Helpdesk successfully!");
        setDisputeTxn(null);
        setDisputeReason("");
      }
    } catch {
      alert("Failed to submit ticket. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadReport = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    
    const primaryColor: [number, number, number] = [0, 85, 255];
    const accentColor: [number, number, number] = [0, 170, 204];
    const greenColor: [number, number, number] = [102, 204, 51];
    
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, pageWidth, 50, 'F');
    
    // Add logo with rounded corners
    const logoSize = 33;
    const logoX = 14;
    const logoY = 7;
    const logoRadius = 6;
    
    // Draw white rounded rect as background for logo
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(logoX, logoY, logoSize, logoSize, logoRadius, logoRadius, 'F');
    
    // Add logo image
    doc.addImage(logoImage, 'JPEG', logoX + 2, logoY + 2, logoSize - 4, logoSize - 4);
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text(merchant?.merchant_name || 'N/A', pageWidth - 14, 18, { align: 'right' });
    
    doc.setFontSize(20);
    doc.text('Transaction Report', pageWidth - 14, 30, { align: 'right' });
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth - 14, 37, { align: 'right' });
    
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Summary', 14, 60);
    
    const summaryY = 65;
    const boxWidth = 55;
    const boxHeight = 25;
    const boxGap = 10;
    
    doc.setFillColor(245, 247, 250);
    doc.roundedRect(14, summaryY, boxWidth, boxHeight, 3, 3, 'F');
    doc.setFillColor(245, 247, 250);
    doc.roundedRect(14 + boxWidth + boxGap, summaryY, boxWidth, boxHeight, 3, 3, 'F');
    doc.setFillColor(245, 247, 250);
    doc.roundedRect(14 + (boxWidth + boxGap) * 2, summaryY, boxWidth, boxHeight, 3, 3, 'F');
    
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 120);
    doc.text('Total Balance', 19, summaryY + 8);
    doc.text("Today's Revenue", 19 + boxWidth + boxGap, summaryY + 8);
    doc.text('Total Transactions', 19 + (boxWidth + boxGap) * 2, summaryY + 8);
    
    doc.setFontSize(12);
    doc.setTextColor(...primaryColor);
    doc.setFont('helvetica', 'bold');
    doc.text(`LKR ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 19, summaryY + 18);
    
    doc.setTextColor(...greenColor);
    doc.text(`LKR ${todayTotal.toLocaleString('en-US', { minimumFractionDigits: 0 })}`, 19 + boxWidth + boxGap, summaryY + 18);
    
    doc.setTextColor(...accentColor);
    doc.text(`${transactions.length}`, 19 + (boxWidth + boxGap) * 2, summaryY + 18);
    
    const completedCount = transactions.filter(t => t.status === 'completed').length;
    const pendingCount = transactions.filter(t => t.status === 'pending').length;
    const failedCount = transactions.filter(t => t.status === 'failed').length;
    const cancelledCount = transactions.filter(t => t.status === 'cancelled').length;
    
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    doc.setFont('helvetica', 'bold');
    doc.text('Transaction Breakdown', 14, 105);
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    
    doc.setFillColor(102, 204, 51);
    doc.circle(19, 115, 2, 'F');
    doc.setTextColor(60, 60, 60);
    doc.text(`Completed: ${completedCount}`, 24, 116);
    
    doc.setFillColor(251, 146, 60);
    doc.circle(70, 115, 2, 'F');
    doc.text(`Pending: ${pendingCount}`, 75, 116);
    
    doc.setFillColor(239, 68, 68);
    doc.circle(120, 115, 2, 'F');
    doc.text(`Failed: ${failedCount}`, 125, 116);
    
    doc.setFillColor(139, 92, 246);
    doc.circle(165, 115, 2, 'F');
    doc.text(`Cancelled: ${cancelledCount}`, 170, 116);
    
    const tableData = filteredTransactions.map(txn => [
      txn.reference_no,
      new Date(txn.created_at).toLocaleDateString(),
      new Date(txn.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      txn.status.charAt(0).toUpperCase() + txn.status.slice(1),
      txn.tag || '-',
      `LKR ${Number(txn.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}`
    ]);
    
    autoTable(doc, {
      startY: 120,
      head: [['Reference', 'Date', 'Time', 'Status', 'Tag', 'Amount']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: primaryColor,
        textColor: 255,
        fontStyle: 'bold',
        fontSize: 9,
        halign: 'center',
      },
      bodyStyles: {
        fontSize: 8,
        textColor: 60,
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
      columnStyles: {
        0: { halign: 'left' },
        1: { halign: 'center' },
        2: { halign: 'center' },
        3: { halign: 'center' },
        4: { halign: 'center' },
        5: { halign: 'right' },
      },
      margin: { left: 14, right: 14 },
      tableWidth: pageWidth - 28,
      didParseCell: (data) => {
        if (data.column.index === 3 && data.section === 'body') {
          const status = data.cell.raw as string;
          if (status === 'Completed') {
            data.cell.styles.textColor = [34, 197, 94];
            data.cell.styles.fontStyle = 'bold';
          } else if (status === 'Pending') {
            data.cell.styles.textColor = [249, 115, 22];
            data.cell.styles.fontStyle = 'bold';
          } else if (status === 'Failed' || status === 'Cancelled') {
            data.cell.styles.textColor = [239, 68, 68];
            data.cell.styles.fontStyle = 'bold';
          }
        }
        if (data.column.index === 5 && data.section === 'body') {
          data.cell.styles.fontStyle = 'bold';
        }
      },
    });
    
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(
        `Page ${i} of ${pageCount} | QR POS Soundbox Report`,
        pageWidth / 2,
        doc.internal.pageSize.getHeight() - 10,
        { align: 'center' }
      );
    }
    
    const fileName = `transaction-report-${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
  };

  const getStatusText = (status: Transaction['status']) => {
    switch (status) {
      case 'completed': return 'Success';
      case 'pending': return 'Pending';
      case 'failed': return 'Failed';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const totalBalance = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const todayTransactions = transactions.filter(t => {
    const today = new Date().toDateString();
    return new Date(t.created_at).toDateString() === today && t.status === 'completed';
  });
  const todayTotal = todayTransactions.reduce((sum, t) => sum + Number(t.amount), 0);

  if (merchantLoading) {
    return (
      <div className="min-h-screen bg-[#001a33] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!merchant) {
    return (
      <div className="min-h-screen bg-[#001a33] flex items-center justify-center p-6">
        <GlassCard className="p-8 max-w-md text-center">
          <AlertCircle className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">No Merchant Account</h2>
          <p className="text-white/60 mb-4">Your account is not linked to a merchant profile. Please contact support.</p>
          <button
            onClick={() => window.location.href = '/'}
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
          >
            Go to Home
          </button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#001a33] relative overflow-hidden font-sans">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[20%] w-[40%] h-[40%] bg-[#00AACC] rounded-full blur-[120px] opacity-10" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#0055FF] rounded-full blur-[120px] opacity-10" />
      </div>

      <Navbar />

      <main className="pt-32 pb-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header & Stats */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Balance Card */}
            <GlassCard className="p-8 lg:col-span-2 bg-gradient-to-br from-[#0055FF]/20 to-[#00AACC]/20 border-white/10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-white/60 font-medium mb-1">{t("dashboard.total_balance")}</p>
                  <h2 className="text-4xl font-bold text-white">LKR {totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h2>
                </div>
                <div className="p-3 bg-white/10 rounded-xl">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#66CC33]/20 border border-[#66CC33]/30 text-[#96e6a1]">
                  <ArrowDownLeft className="w-4 h-4" />
                  <span className="font-medium">+ LKR {todayTotal.toLocaleString('en-US', { minimumFractionDigits: 0 })} {t("dashboard.today")}</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">{new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                </div>
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="p-8 flex flex-col justify-center gap-4">
              <h3 className="text-white font-bold text-lg mb-2">{t("dashboard.quick_actions")}</h3>
              <button onClick={handleDownloadReport} className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-medium transition-colors flex items-center justify-center gap-2">
                <Download className="w-4 h-4" /> {t("dashboard.download_report")}
              </button>
              <button 
                onClick={() => setQrModalOpen(true)}
                className="w-full py-3 rounded-xl bg-[#0055FF] hover:bg-[#0044cc] text-white font-medium transition-colors shadow-lg shadow-blue-500/20"
              >
                {t("dashboard.daily_settlement")}
              </button>
            </GlassCard>
          </div>

          {/* Transactions Section */}
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="text-2xl font-bold text-white">{t("dashboard.recent_transactions")}</h3>
              
              <div className="flex gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input 
                    type="text" 
                    placeholder={t("dashboard.search_placeholder")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:bg-white/10 w-full md:w-64"
                  />
                </div>
                <button className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>

            {error && (
              <GlassCard className="p-4">
                <div className="flex items-center gap-3 text-red-400">
                  <AlertCircle className="w-5 h-5" />
                  <span>{error}</span>
                </div>
              </GlassCard>
            )}

            <GlassCard className="overflow-hidden">
              {loading ? (
                <div className="flex items-center justify-center p-12">
                  <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-white/50 text-xs uppercase tracking-wider">
                        <th className="p-6 font-medium">{t("dashboard.table.id")}</th>
                        <th className="p-6 font-medium">{t("dashboard.table.date_time")}</th>
                        <th className="p-6 font-medium">{t("dashboard.table.status")}</th>
                        <th className="p-6 font-medium text-right">{t("dashboard.table.amount")}</th>
                      </tr>
                    </thead>
                    <tbody className="text-white/80 text-sm">
                      {filteredTransactions.map((txn) => {
                        const statusText = getStatusText(txn.status);
                        return (
                          <React.Fragment key={txn.id}>
                            <tr 
                              onClick={() => setExpandedTxn(expandedTxn === txn.id ? null : txn.id)}
                              className={`border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer ${expandedTxn === txn.id ? 'bg-white/5' : ''}`}
                            >
                              <td className="p-6 font-mono text-white/60">{txn.reference_no}</td>
                              <td className="p-6 text-white/60">
                                <div>{new Date(txn.created_at).toLocaleDateString()}</div>
                                <div className="text-xs opacity-50">{new Date(txn.created_at).toLocaleTimeString()}</div>
                              </td>
                              <td className="p-6">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={(e) => txn.tag !== 'STATIC' && handleStatusClick(e, txn)}
                                    disabled={txn.tag === 'STATIC'}
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-transform ${
                                      txn.tag === 'STATIC'
                                        ? 'cursor-not-allowed opacity-50'
                                        : 'hover:scale-105 active:scale-95'
                                    } ${
                                      txn.status === 'completed' 
                                        ? 'bg-[#66CC33]/10 border-[#66CC33]/20 text-[#96e6a1]' 
                                        : txn.status === 'pending'
                                        ? 'bg-orange-500/10 border-orange-500/20 text-orange-400'
                                        : 'bg-red-500/10 border-red-500/20 text-red-400'
                                    }`}
                                  >
                                    {txn.status === 'completed' ? <CheckCircle className="w-3 h-3" /> : 
                                     txn.status === 'pending' ? <Clock className="w-3 h-3" /> : 
                                     <ArrowUpRight className="w-3 h-3 rotate-45" />}
                                    {t(`dashboard.status.${statusText.toLowerCase()}`)}
                                  </button>
                                  {txn.tag === 'STATIC' && (
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-500/10 border border-purple-500/20 text-purple-400">
                                      STATIC
                                    </span>
                                  )}
                                  {openTicketIds.has(txn.id) && (
                                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                                      <Ticket className="w-3 h-3" /> {t("dashboard.ticket_open")}
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="p-6 text-right font-bold text-white text-base">
                                LKR {Number(txn.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                              </td>
                            </tr>
                            {expandedTxn === txn.id && (
                              <tr className="bg-white/5">
                                <td colSpan={4} className="p-6">
                                  <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex justify-end gap-4"
                                  >
                                    <button 
                                      onClick={(e) => handlePrint(e)}
                                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
                                    >
                                      <Printer className="w-4 h-4" /> {t("dashboard.actions.print")}
                                    </button>
                                    <button 
                                      onClick={(e) => handleWhatsAppShare(e, txn)}
                                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] text-sm font-medium transition-colors border border-[#25D366]/30"
                                    >
                                      <MessageCircle className="w-4 h-4" /> {t("dashboard.actions.share_whatsapp")}
                                    </button>
                                  </motion.div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
              {!loading && filteredTransactions.length === 0 && (
                <div className="p-12 text-center text-white/40">
                  {t("dashboard.no_transactions")}
                </div>
              )}
            </GlassCard>
          </div>
        </div>
      </main>

      {/* Dispute Modal */}
      <AnimatePresence>
        {disputeTxn && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg"
            >
              <GlassCard className="p-8 bg-[#001a33] border-white/20">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white">{t("dashboard.actions.dispute")}</h3>
                  <button onClick={() => { setDisputeTxn(null); setDisputeReason(""); }} className="text-white/60 hover:text-white">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <span className="block text-white/50 text-xs uppercase mb-1">{t("dashboard.table.id")}</span>
                      <span className="text-white font-mono">{disputeTxn.reference_no}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <span className="block text-white/50 text-xs uppercase mb-1">{t("dashboard.table.amount")}</span>
                      <span className="text-white font-bold">LKR {Number(disputeTxn.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <span className="block text-white/50 text-xs uppercase mb-1">{t("dashboard.table.date_time")}</span>
                      <span className="text-white">{new Date(disputeTxn.created_at).toLocaleDateString()} {new Date(disputeTxn.created_at).toLocaleTimeString()}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <span className="block text-white/50 text-xs uppercase mb-1">{t("dashboard.table.status")}</span>
                      <div className="flex items-center gap-2">
                        <span className={`font-medium ${
                          disputeTxn.status === 'completed' ? 'text-[#96e6a1]' : 
                          disputeTxn.status === 'pending' ? 'text-orange-400' : 'text-red-400'
                        }`}>
                          {t(`dashboard.status.${getStatusText(disputeTxn.status).toLowerCase()}`)}
                        </span>
                        {disputeTxn.tag === 'STATIC' && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-500/10 border border-purple-500/20 text-purple-400">
                            STATIC
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">{t("dashboard.actions.dispute_reason")}</label>
                    <textarea 
                      className={`w-full h-24 bg-white/5 border border-white/10 rounded-xl p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#00c6ff]/50 ${openTicketIds.has(disputeTxn.id) ? 'opacity-70 cursor-not-allowed' : ''}`}
                      placeholder="Describe the issue..."
                      value={disputeReason}
                      onChange={(e) => setDisputeReason(e.target.value)}
                      readOnly={openTicketIds.has(disputeTxn.id)}
                    ></textarea>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex gap-3">
                    <button 
                      onClick={() => { setDisputeTxn(null); setDisputeReason(""); }}
                      className="flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                    >
                      {t("dashboard.actions.close")}
                    </button>
                    <button 
                      onClick={(e) => handleWhatsAppShare(e, disputeTxn, true)}
                      className="flex-1 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold shadow-lg shadow-green-500/20 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" /> {t("dashboard.actions.share_whatsapp")}
                    </button>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={(e) => handleHelpdeskShare(e, disputeTxn)}
                      className="flex-1 py-3 rounded-xl bg-[#00AACC] hover:bg-[#0099bb] text-white font-bold shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" /> {t("dashboard.actions.helpdesk_whatsapp")}
                    </button>
                    <button 
                      onClick={handleSubmitToHelpdesk}
                      disabled={submitting || openTicketIds.has(disputeTxn.id)}
                      className="flex-1 py-3 rounded-xl bg-[#0055FF] hover:bg-[#0044cc] disabled:bg-[#0055FF]/50 disabled:cursor-not-allowed text-white font-bold shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-colors"
                    >
                      {submitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Share2 className="w-5 h-5" />
                      )}
                      {openTicketIds.has(disputeTxn.id) 
                        ? t("dashboard.ticket_already_open") 
                        : submitting ? "Submitting..." : t("dashboard.actions.submit_helpdesk")}
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        )}
       </AnimatePresence>

      <QRCodeModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        merchantId={merchant?.merchant_id || ''}
      />
    </div>
  );
}
