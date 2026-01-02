'use client';

import { useState } from 'react';
import { CreditCard, Clock, CheckCircle, AlertCircle, Download } from 'lucide-react';
import { mockInvoices, getJobById, getUserById } from '@/lib/mockData';
import { formatCurrency, formatDate } from '@/lib/utils';
import EmptyState from '@/components/shared/EmptyState';
import { useAuth } from '@/contexts/AuthContext';

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'paid'>('all');
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const { currentUser } = useAuth();
  
  if (!currentUser) return null;
  
  // Only show invoices for the current agent
  const agentInvoices = mockInvoices.filter(inv => inv.agent_id === currentUser.id);
  
  const handleViewDetails = (invoice: any) => {
    setSelectedInvoice(invoice);
    setShowModal(true);
  };
  
  const handleDownloadPDF = async (invoice: any) => {
    const { jsPDF } = await import('jspdf');
    const job = getJobById(invoice.job_id);
    const contractor = getUserById(invoice.contractor_id);
    
    const pdf = new jsPDF();
    
    pdf.setFontSize(24);
    pdf.text('PAYMENT INVOICE', 105, 30, { align: 'center' });
    pdf.setFontSize(16);
    pdf.text(`#${invoice.invoice_number}`, 105, 40, { align: 'center' });
    
    pdf.setFontSize(12);
    pdf.text('From:', 20, 60);
    pdf.text(contractor?.name || '', 20, 70);
    pdf.text(contractor?.email || '', 20, 80);
    
    pdf.text('Job Details:', 120, 60);
    pdf.text(job?.title || '', 120, 70);
    pdf.text(`Issue Date: ${new Date(invoice.issue_date).toLocaleDateString()}`, 120, 80);
    pdf.text(`Due Date: ${new Date(invoice.due_date).toLocaleDateString()}`, 120, 90);
    
    pdf.text('Payment Breakdown', 20, 110);
    pdf.line(20, 115, 190, 115);
    
    pdf.text('Labor Hours:', 20, 130);
    pdf.text(`${invoice.labor_hours} hrs @ ₹${invoice.hourly_rate}/hr`, 80, 130);
    pdf.text(`₹${invoice.labor_total}`, 160, 130);
    
    pdf.text('Materials:', 20, 145);
    pdf.text(`₹${invoice.materials_total}`, 160, 145);
    
    pdf.text(`Subtotal: ₹${invoice.subtotal}`, 120, 170);
    pdf.text(`VAT (${invoice.vat_percentage}%): ₹${invoice.vat_amount}`, 120, 180);
    pdf.setFontSize(14);
    pdf.text(`TOTAL: ₹${invoice.total}`, 120, 195);
    
    pdf.save(`Payment-Invoice-${invoice.invoice_number}.pdf`);
  };
  
  const invoices = agentInvoices;
  const filteredInvoices = activeTab === 'all' ? invoices : invoices.filter(inv => inv.status === activeTab);

  const tabs = [
    { key: 'all' as const, label: 'All', count: invoices.length },
    { key: 'pending' as const, label: 'Pending', count: invoices.filter(i => i.status === 'sent').length },
    { key: 'approved' as const, label: 'Approved', count: invoices.filter(i => i.status === 'approved').length },
    { key: 'paid' as const, label: 'Paid', count: invoices.filter(i => i.status === 'paid').length },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'approved': return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case 'paid': return null;
      default: return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="space-y-6">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
            Payments
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage invoices and payments
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-1">
          <div className="flex space-x-1">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {filteredInvoices.length > 0 ? (
          <div className="space-y-4">
            {filteredInvoices.map(invoice => (
              <div key={invoice.id} className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gray-100/80 dark:bg-gray-700/80 rounded-lg border border-gray-200/50 dark:border-gray-600/50 shadow-sm">
                      <CreditCard className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        Invoice #{invoice.invoice_number}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Issued {formatDate(invoice.issue_date)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {formatCurrency(invoice.total)}
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusIcon(invoice.status)}
                      <span className="text-sm capitalize text-gray-600 dark:text-gray-400">
                        {invoice.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200/70 dark:border-gray-700/70">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Labor:</span>
                      <span className="ml-2 font-medium">{formatCurrency(invoice.labor_total)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Materials:</span>
                      <span className="ml-2 font-medium">{formatCurrency(invoice.materials_total)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Due:</span>
                      <span className="ml-2 font-medium">{formatDate(invoice.due_date)}</span>
                    </div>
                  </div>
                </div>
                
                {invoice.status === 'sent' && (
                  <div className="mt-4 flex space-x-2">
                    <button className="btn-primary text-sm shadow-md border border-blue-500/50">Approve & Pay</button>
                    <button 
                      onClick={() => handleViewDetails(invoice)}
                      className="btn-outline text-sm shadow-md border-2"
                    >
                      View Details
                    </button>
                    <button 
                      onClick={() => handleDownloadPDF(invoice)}
                      className="btn-outline text-sm flex items-center space-x-1 shadow-md border-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                )}
                
                {(invoice.status === 'approved' || invoice.status === 'paid') && (
                  <div className="mt-4 flex space-x-2">
                    <button 
                      onClick={() => handleViewDetails(invoice)}
                      className="btn-outline text-sm shadow-md border-2"
                    >
                      View Details
                    </button>
                    <button 
                      onClick={() => handleDownloadPDF(invoice)}
                      className="btn-outline text-sm flex items-center space-x-1 shadow-md border-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
            <EmptyState
              title="No invoices found"
              description="Invoices will appear here when contractors submit them"
            />
          </div>
        )}

        {/* Invoice Details Modal */}
        {showModal && selectedInvoice && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-white/50 dark:border-gray-700/50 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Invoice #{selectedInvoice.invoice_number}
                  </h2>
                  <button 
                    onClick={() => setShowModal(false)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    ×
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Invoice Details</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Issue Date: {formatDate(selectedInvoice.issue_date)}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Due Date: {formatDate(selectedInvoice.due_date)}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Status: <span className="capitalize">{selectedInvoice.status}</span></p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Contractor</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{getUserById(selectedInvoice.contractor_id)?.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{getUserById(selectedInvoice.contractor_id)?.email}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Payment Breakdown</h3>
                    <div className="bg-gray-50/80 dark:bg-gray-700/80 p-4 rounded-lg space-y-2 border border-gray-200/50 dark:border-gray-600/50 shadow-sm">
                      <div className="flex justify-between">
                        <span>Labor ({selectedInvoice.labor_hours} hrs @ ₹{selectedInvoice.hourly_rate}/hr)</span>
                        <span>₹{selectedInvoice.labor_total}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Materials</span>
                        <span>₹{selectedInvoice.materials_total}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{selectedInvoice.subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>VAT ({selectedInvoice.vat_percentage}%)</span>
                        <span>₹{selectedInvoice.vat_amount}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-2">
                        <span>Total</span>
                        <span>₹{selectedInvoice.total}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 mt-6">
                  <button 
                    onClick={() => setShowModal(false)}
                    className="btn-outline shadow-md border-2"
                  >
                    Close
                  </button>
                  <button 
                    onClick={() => {
                      handleDownloadPDF(selectedInvoice);
                      setShowModal(false);
                    }}
                    className="btn-primary flex items-center space-x-1 shadow-md border border-blue-500/50"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}