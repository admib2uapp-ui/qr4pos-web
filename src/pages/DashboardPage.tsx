import { GlassCard } from "@/components/GlassCard";
import { Navbar } from "@/components/Navbar";
import { TRANSACTIONS } from "@/lib/constants";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownLeft, ArrowUpRight, Calendar, CheckCircle, Clock, CreditCard, Download, Filter, MessageCircle, Printer, Search, Share2, X } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedTxn, setExpandedTxn] = useState<string | null>(null);
  const [disputeTxn, setDisputeTxn] = useState<typeof TRANSACTIONS[0] | null>(null);
  const { t } = useTranslation();

  const filteredTransactions = TRANSACTIONS.filter(t => 
    t.sender.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusClick = (e: React.MouseEvent, txn: typeof TRANSACTIONS[0]) => {
    e.stopPropagation();
    setDisputeTxn(txn);
  };

  const handlePrint = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.print();
  };

  const handleWhatsAppShare = (e: React.MouseEvent, txn: typeof TRANSACTIONS[0], isDispute = false) => {
    e.stopPropagation();
    const text = isDispute 
      ? `Dispute for Transaction ${txn.id}. Amount: LKR ${txn.amount}. Date: ${txn.date}. Please investigate.`
      : `Transaction Details: ${txn.id} from ${txn.sender}. Amount: LKR ${txn.amount}. Status: ${txn.status}.`;
    
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleHelpdeskShare = (e: React.MouseEvent, txn: typeof TRANSACTIONS[0]) => {
    e.stopPropagation();
    const helpdeskNumber = "94777123456"; // Example Helpdesk Number
    const text = `Helpdesk Request: Issue with Transaction ${txn.id}. Amount: LKR ${txn.amount}. Please assist.`;
    const url = `https://wa.me/${helpdeskNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleSubmitToHelpdesk = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert("Ticket submitted to Helpdesk database successfully!");
  };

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
                  <h2 className="text-4xl font-bold text-white">LKR 12,450.00</h2>
                </div>
                <div className="p-3 bg-white/10 rounded-xl">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#66CC33]/20 border border-[#66CC33]/30 text-[#96e6a1]">
                  <ArrowDownLeft className="w-4 h-4" />
                  <span className="font-medium">+ LKR 1,250 {t("dashboard.today")}</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">Feb 2024</span>
                </div>
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="p-8 flex flex-col justify-center gap-4">
              <h3 className="text-white font-bold text-lg mb-2">{t("dashboard.quick_actions")}</h3>
              <button className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-medium transition-colors flex items-center justify-center gap-2">
                <Download className="w-4 h-4" /> {t("dashboard.download_report")}
              </button>
              <button className="w-full py-3 rounded-xl bg-[#0055FF] hover:bg-[#0044cc] text-white font-medium transition-colors shadow-lg shadow-blue-500/20">
                {t("dashboard.generate_qr")}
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

            <GlassCard className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-white/50 text-xs uppercase tracking-wider">
                      <th className="p-6 font-medium">{t("dashboard.table.id")}</th>
                      <th className="p-6 font-medium">{t("dashboard.table.sender")}</th>
                      <th className="p-6 font-medium">{t("dashboard.table.date_time")}</th>
                      <th className="p-6 font-medium">{t("dashboard.table.status")}</th>
                      <th className="p-6 font-medium text-right">{t("dashboard.table.amount")}</th>
                    </tr>
                  </thead>
                  <tbody className="text-white/80 text-sm">
                    {filteredTransactions.map((txn) => (
                      <>
                        <tr 
                          key={txn.id} 
                          onClick={() => setExpandedTxn(expandedTxn === txn.id ? null : txn.id)}
                          className={`border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer ${expandedTxn === txn.id ? 'bg-white/5' : ''}`}
                        >
                          <td className="p-6 font-mono text-white/60">{txn.id}</td>
                          <td className="p-6 font-medium text-white">{txn.sender}</td>
                          <td className="p-6 text-white/60">
                            <div>{txn.date}</div>
                            <div className="text-xs opacity-50">{txn.time}</div>
                          </td>
                          <td className="p-6">
                            <button
                              onClick={(e) => handleStatusClick(e, txn)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-transform hover:scale-105 active:scale-95 ${
                                txn.status === 'Success' 
                                  ? 'bg-[#66CC33]/10 border-[#66CC33]/20 text-[#96e6a1]' 
                                  : txn.status === 'Pending'
                                  ? 'bg-orange-500/10 border-orange-500/20 text-orange-400'
                                  : 'bg-red-500/10 border-red-500/20 text-red-400'
                              }`}
                            >
                              {txn.status === 'Success' ? <CheckCircle className="w-3 h-3" /> : 
                               txn.status === 'Pending' ? <Clock className="w-3 h-3" /> : 
                               <ArrowUpRight className="w-3 h-3 rotate-45" />}
                              {t(`dashboard.status.${txn.status.toLowerCase()}`)}
                            </button>
                          </td>
                          <td className="p-6 text-right font-bold text-white text-base">
                            LKR {txn.amount.toFixed(2)}
                          </td>
                        </tr>
                        {expandedTxn === txn.id && (
                          <tr className="bg-white/5">
                            <td colSpan={5} className="p-6">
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
                      </>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredTransactions.length === 0 && (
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
                  <button onClick={() => setDisputeTxn(null)} className="text-white/60 hover:text-white">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <span className="block text-white/50 text-xs uppercase mb-1">{t("dashboard.table.id")}</span>
                      <span className="text-white font-mono">{disputeTxn.id}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <span className="block text-white/50 text-xs uppercase mb-1">{t("dashboard.table.amount")}</span>
                      <span className="text-white font-bold">LKR {disputeTxn.amount.toFixed(2)}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <span className="block text-white/50 text-xs uppercase mb-1">{t("dashboard.table.date_time")}</span>
                      <span className="text-white">{disputeTxn.date} {disputeTxn.time}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <span className="block text-white/50 text-xs uppercase mb-1">{t("dashboard.table.status")}</span>
                      <span className={`font-medium ${
                        disputeTxn.status === 'Success' ? 'text-[#96e6a1]' : 
                        disputeTxn.status === 'Pending' ? 'text-orange-400' : 'text-red-400'
                      }`}>
                        {t(`dashboard.status.${disputeTxn.status.toLowerCase()}`)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">{t("dashboard.actions.dispute_reason")}</label>
                    <textarea 
                      className="w-full h-24 bg-white/5 border border-white/10 rounded-xl p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#00c6ff]/50"
                      placeholder="Describe the issue..."
                    ></textarea>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setDisputeTxn(null)}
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
                      className="flex-1 py-3 rounded-xl bg-[#0055FF] hover:bg-[#0044cc] text-white font-bold shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-5 h-5" /> {t("dashboard.actions.submit_helpdesk")}
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
