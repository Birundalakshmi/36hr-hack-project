'use client';

import { useState } from 'react';
import { FileText, IndianRupee, Download, Eye, Calendar, User } from 'lucide-react';
import { mockInvoices, getUserById, getJobById, getPropertyById } from '@/lib/mockData';
import { formatCurrency, formatDate } from '@/lib/utils';
import EmptyState from '@/components/shared/EmptyState';
import Modal from '@/components/shared/Modal';
import { useAuth } from '@/contexts/AuthContext';

export default function InvoicesPage() {
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  // Only show invoices for the current contractor
  const contractorInvoices = mockInvoices.filter(inv => inv.contractor_id === currentUser.id);

  const handleViewInvoice = (invoiceId: string) => {
    setSelectedInvoice(invoiceId);
    setShowInvoiceModal(true);
  };

  const handleDownloadPDF = async (invoice: any) => {
    const { jsPDF } = await import('jspdf');
    const job = getJobById(invoice.job_id);
    const property = job ? getPropertyById(job.property_id) : null;
    const agent = getUserById(invoice.agent_id);
    
    const pdf = new jsPDF();
    
    // Header
    pdf.setFontSize(24);
    pdf.text('INVOICE', 105, 30, { align: 'center' });
    pdf.setFontSize(16);
    pdf.text(`#${invoice.invoice_number}`, 105, 40, { align: 'center' });
    
    // Bill To
    pdf.setFontSize(12);
    pdf.text('Bill To:', 20, 60);
    pdf.text(agent?.name || '', 20, 70);
    pdf.text(agent?.company || '', 20, 80);
    pdf.text(agent?.email || '', 20, 90);
    
    // Property
    pdf.text('Property:', 120, 60);
    pdf.text(property?.address || '', 120, 70);
    pdf.text(`${property?.city}, ${property?.state} ${property?.zip}`, 120, 80);
    
    // Dates
    pdf.text(`Issue Date: ${new Date(invoice.issue_date).toLocaleDateString()}`, 20, 110);
    pdf.text(`Due Date: ${new Date(invoice.due_date).toLocaleDateString()}`, 20, 120);
    pdf.text(`Job: ${job?.title}`, 20, 130);
    
    // Labor Table
    pdf.text('Description', 20, 150);
    pdf.text('Hours', 100, 150);
    pdf.text('Rate', 130, 150);
    pdf.text('Total', 160, 150);
    pdf.line(20, 155, 190, 155);
    
    pdf.text('Professional Services', 20, 165);
    pdf.text(invoice.labor_hours.toString(), 100, 165);
    pdf.text(`Rs.${invoice.hourly_rate}`, 130, 165);
    pdf.text(`Rs.${invoice.labor_total}`, 160, 165);
    
    // Materials
    let yPos = 180;
    if (invoice.materials.length > 0) {
      pdf.text('Materials:', 20, yPos);
      yPos += 15;
      invoice.materials.forEach((material: any) => {
        pdf.text(`${material.name} (${material.quantity}x)`, 20, yPos);
        pdf.text(`Rs.${material.total}`, 160, yPos);
        yPos += 10;
      });
    }
    
    // Totals
    yPos += 20;
    pdf.text(`Subtotal: Rs.${invoice.subtotal}`, 120, yPos);
    pdf.text(`VAT (${invoice.vat_percentage}%): Rs.${invoice.vat_amount}`, 120, yPos + 10);
    pdf.setFontSize(14);
    pdf.text(`TOTAL: Rs.${invoice.total}`, 120, yPos + 25);
    
    pdf.save(`Invoice-${invoice.invoice_number}.pdf`);
  };

  const invoice = selectedInvoice ? contractorInvoices.find(inv => inv.id === selectedInvoice) : null;
  const job = invoice ? getJobById(invoice.job_id) : null;
  const property = job ? getPropertyById(job.property_id) : null;
  const agent = invoice ? getUserById(invoice.agent_id) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="space-y-6">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
            Invoices
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your invoices and earnings
          </p>
        </div>

        {contractorInvoices.length > 0 ? (
          <div className="space-y-4">
            {contractorInvoices.map(invoice => {
              const job = getJobById(invoice.job_id);
              const property = job ? getPropertyById(job.property_id) : null;
              
              return (
                <div key={invoice.id} className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-green-100/80 dark:bg-green-900/30 rounded-lg border border-green-200/50 dark:border-green-700/50 shadow-sm">
                        <FileText className="w-6 h-6 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Invoice #{invoice.invoice_number}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {job?.title} - {property?.address}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Issued {formatDate(invoice.issue_date)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {formatCurrency(invoice.total)}
                      </div>
                      <div className="text-sm capitalize text-gray-600 dark:text-gray-400">
                        {invoice.status}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleViewInvoice(invoice.id)}
                      className="btn-outline text-sm flex items-center shadow-md border-2"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </button>
                    <button 
                      onClick={() => handleDownloadPDF(invoice)}
                      className="btn-primary text-sm flex items-center shadow-md border border-blue-500/50"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
            <EmptyState
              title="No invoices yet"
              description="Complete jobs to generate invoices"
            />
          </div>
        )}

      {/* Invoice Detail Modal */}
      <Modal
        isOpen={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
        title="Invoice Details"
        size="lg"
      >
        {invoice && (
          <div className="space-y-6">
            {/* Invoice Header */}
            <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Invoice #{invoice.invoice_number}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    {job?.title}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {formatCurrency(invoice.total)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                    Status: {invoice.status}
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Bill To:</h4>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <p>{agent?.name}</p>
                    <p>{agent?.company}</p>
                    <p>{agent?.email}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Property:</h4>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <p>{property?.address}</p>
                    <p>{property?.city}, {property?.state} {property?.zip}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Issue Date:</span>
                  <p className="font-medium">{formatDate(invoice.issue_date)}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Due Date:</span>
                  <p className="font-medium">{formatDate(invoice.due_date)}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Payment Terms:</span>
                  <p className="font-medium">Net 15</p>
                </div>
              </div>
            </div>

            {/* Labor Details */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Labor</h3>
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">Description</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-900 dark:text-white">Hours</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-900 dark:text-white">Rate</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-900 dark:text-white">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-gray-200 dark:border-gray-700">
                      <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">Professional Services</td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 text-right">{invoice.labor_hours}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 text-right">{formatCurrency(invoice.hourly_rate)}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white text-right">{formatCurrency(invoice.labor_total)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Materials */}
            {invoice.materials.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Materials</h3>
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">Item</th>
                        <th className="px-4 py-3 text-right text-sm font-medium text-gray-900 dark:text-white">Qty</th>
                        <th className="px-4 py-3 text-right text-sm font-medium text-gray-900 dark:text-white">Unit Cost</th>
                        <th className="px-4 py-3 text-right text-sm font-medium text-gray-900 dark:text-white">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoice.materials.map((material, index) => (
                        <tr key={index} className="border-t border-gray-200 dark:border-gray-700">
                          <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{material.name}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 text-right">{material.quantity}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 text-right">{formatCurrency(material.unit_cost)}</td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white text-right">{formatCurrency(material.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Invoice Summary */}
            <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
                  <span className="font-medium">{formatCurrency(invoice.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">VAT ({invoice.vat_percentage}%):</span>
                  <span className="font-medium">{formatCurrency(invoice.vat_amount)}</span>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-600 pt-2 flex justify-between">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">Total:</span>
                  <span className="text-lg font-bold text-green-600 dark:text-green-400">{formatCurrency(invoice.total)}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              <button 
                onClick={() => handleDownloadPDF(invoice)}
                className="btn-primary flex items-center"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </button>
              <button 
                onClick={() => setShowInvoiceModal(false)}
                className="btn-outline"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
      </div>
    </div>
  );
}