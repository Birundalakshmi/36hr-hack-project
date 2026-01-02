'use client';

import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { Application, QuoteItem } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import Modal from './Modal';

interface EditApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  application: Application;
  onSave: (updatedApplication: Partial<Application>) => void;
}

export default function EditApplicationModal({ 
  isOpen, 
  onClose, 
  application, 
  onSave 
}: EditApplicationModalProps) {
  const [bidAmount, setBidAmount] = useState(application.bid_amount.toString());
  const [availabilityStart, setAvailabilityStart] = useState(
    new Date(application.availability_start).toISOString().split('T')[0]
  );
  const [estimatedDays, setEstimatedDays] = useState(application.estimated_completion_days.toString());
  const [coverMessage, setCoverMessage] = useState(application.cover_message);
  const [quoteBreakdown, setQuoteBreakdown] = useState<QuoteItem[]>(application.quote_breakdown);

  const addQuoteItem = () => {
    setQuoteBreakdown([...quoteBreakdown, {
      description: '',
      quantity: 1,
      unit_price: 0,
      total: 0
    }]);
  };

  const removeQuoteItem = (index: number) => {
    setQuoteBreakdown(quoteBreakdown.filter((_, i) => i !== index));
  };

  const updateQuoteItem = (index: number, field: keyof QuoteItem, value: string | number) => {
    const updated = [...quoteBreakdown];
    updated[index] = { ...updated[index], [field]: value };
    
    if (field === 'quantity' || field === 'unit_price') {
      updated[index].total = updated[index].quantity * updated[index].unit_price;
    }
    
    setQuoteBreakdown(updated);
    
    // Update total bid amount
    const total = updated.reduce((sum, item) => sum + item.total, 0);
    setBidAmount(total.toString());
  };

  const handleSave = () => {
    const updatedApplication: Partial<Application> = {
      bid_amount: parseFloat(bidAmount),
      availability_start: availabilityStart,
      estimated_completion_days: parseInt(estimatedDays),
      cover_message: coverMessage,
      quote_breakdown: quoteBreakdown
    };
    
    onSave(updatedApplication);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Application">
      <div className="space-y-6">
        {/* Bid Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Bid Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
            <input
              type="number"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              className="input pl-8"
              placeholder="0.00"
              step="0.01"
            />
          </div>
        </div>

        {/* Availability Start */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Start Date
          </label>
          <input
            type="date"
            value={availabilityStart}
            onChange={(e) => setAvailabilityStart(e.target.value)}
            className="input"
          />
        </div>

        {/* Estimated Days */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Estimated Completion (days)
          </label>
          <input
            type="number"
            value={estimatedDays}
            onChange={(e) => setEstimatedDays(e.target.value)}
            className="input"
            min="1"
          />
        </div>

        {/* Cover Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Cover Message
          </label>
          <textarea
            value={coverMessage}
            onChange={(e) => setCoverMessage(e.target.value)}
            className="input"
            rows={4}
            placeholder="Describe your experience and approach..."
          />
        </div>

        {/* Quote Breakdown */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Quote Breakdown
            </label>
            <button
              type="button"
              onClick={addQuoteItem}
              className="btn-secondary text-sm flex items-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>Add Item</span>
            </button>
          </div>
          
          <div className="space-y-3">
            {quoteBreakdown.map((item, index) => (
              <div key={index} className="grid grid-cols-12 gap-2 items-end">
                <div className="col-span-5">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateQuoteItem(index, 'description', e.target.value)}
                    className="input text-sm"
                    placeholder="Description"
                  />
                </div>
                <div className="col-span-2">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuoteItem(index, 'quantity', parseInt(e.target.value) || 0)}
                    className="input text-sm"
                    placeholder="Qty"
                    min="1"
                  />
                </div>
                <div className="col-span-3">
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">₹</span>
                    <input
                      type="number"
                      value={item.unit_cost}
                      onChange={(e) => updateQuoteItem(index, 'unit_cost', parseFloat(e.target.value) || 0)}
                      className="input text-sm pl-6"
                      placeholder="0.00"
                      step="0.01"
                    />
                  </div>
                </div>
                <div className="col-span-1">
                  <button
                    type="button"
                    onClick={() => removeQuoteItem(index)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="col-span-12 text-right text-sm text-gray-600 dark:text-gray-400">
                  Total: {formatCurrency(item.total)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
            <div className="flex justify-between items-center font-semibold">
              <span>Total Bid Amount:</span>
              <span className="text-lg">{formatCurrency(parseFloat(bidAmount) || 0)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3 pt-4">
          <button
            onClick={handleSave}
            className="btn-primary flex-1"
          >
            Save Changes
          </button>
          <button
            onClick={onClose}
            className="btn-outline flex-1"
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
}