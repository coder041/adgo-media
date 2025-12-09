import { useData } from '../contexts/DataContext';
import { Card } from '../components/common/Card';
import { Tooltip, TipCard } from '../components/common/Tooltip';
import { FiFileText, FiCheckCircle, FiAlertTriangle, FiDollarSign, FiInfo, FiClock } from 'react-icons/fi';
import { format } from 'date-fns';
import { useState } from 'react';

export default function InvoicesPage() {
  const { invoices } = useData();
  const [showTips, setShowTips] = useState(invoices.length === 0);

  const totalInvoices = invoices.length;
  const amountPaid = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.amount, 0);
  const amountUnpaid = invoices
    .filter(inv => inv.status === 'unpaid')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const unpaidInvoices = invoices.filter(inv => inv.status === 'unpaid');
  const overdueInvoices = unpaidInvoices.filter(inv => {
    const dueDate = new Date(inv.dueDate);
    return dueDate < new Date();
  });

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-2">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Invoices
          </h1>
          <Tooltip content="View and manage your invoices. Invoices are automatically generated when campaigns are created. Payment is due within 30 days.">
            <FiInfo className="w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors cursor-help" />
          </Tooltip>
        </div>
        <p className="text-gray-600">View and manage your invoices</p>
      </div>

      {/* Tips Section */}
      {showTips && invoices.length === 0 && (
        <div className="mb-6 space-y-3">
          <TipCard
            title="No Invoices Yet"
            description="Invoices are automatically generated when you create campaigns. Once a campaign is submitted, an invoice will appear here for review and payment."
            icon={<FiFileText className="w-5 h-5" />}
            variant="info"
          />
        </div>
      )}

      {invoices.length > 0 && overdueInvoices.length > 0 && (
        <div className="mb-6">
          <TipCard
            title="Overdue Invoices"
            description={`You have ${overdueInvoices.length} overdue invoice(s). Please review and make payment to avoid service interruption.`}
            icon={<FiAlertTriangle className="w-5 h-5" />}
            variant="warning"
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card hover className="animate-scale-in" style={{ animationDelay: '0ms' }}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600 font-medium">Total Invoices</span>
            <div className="p-3 bg-blue-100 rounded-xl">
              <FiFileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-4xl font-extrabold text-gray-900">{totalInvoices}</p>
          <Tooltip content="Total number of invoices generated from all your campaigns">
            <div className="mt-2 text-xs text-gray-500 cursor-help">View details →</div>
          </Tooltip>
        </Card>

        <Card hover className="animate-scale-in" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600 font-medium">Amount Paid</span>
            <div className="p-3 bg-green-100 rounded-xl">
              <FiCheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-4xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            €{amountPaid.toFixed(2)}
          </p>
          <Tooltip content="Total amount you've paid for completed campaigns">
            <div className="mt-2 text-xs text-gray-500 cursor-help">View details →</div>
          </Tooltip>
        </Card>

        <Card hover className="animate-scale-in" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600 font-medium">Amount Unpaid</span>
            <div className="p-3 bg-orange-100 rounded-xl">
              <FiAlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <p className="text-4xl font-extrabold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            €{amountUnpaid.toFixed(2)}
          </p>
          <Tooltip content="Total outstanding amount from pending and active campaigns">
            <div className="mt-2 text-xs text-gray-500 cursor-help">View details →</div>
          </Tooltip>
        </Card>
      </div>

      {invoices.length === 0 ? (
        <Card className="text-center py-20 animate-scale-in" gradient>
          <div className="flex justify-center mb-6">
            <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center shadow-lg">
              <FiFileText className="w-16 h-16 text-gray-400" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">No Invoices Yet</h2>
          <p className="text-gray-600 text-lg">Your invoices will appear here once campaigns are created</p>
        </Card>
      ) : (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {invoices.length} {invoices.length === 1 ? 'invoice' : 'invoices'}
            </div>
            <button
              onClick={() => setShowTips(!showTips)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {showTips ? 'Hide Tips' : 'Show Tips'}
            </button>
          </div>
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-100">
                    <th className="text-left py-4 px-6 font-bold text-gray-900">Invoice ID</th>
                    <th className="text-left py-4 px-6 font-bold text-gray-900">Campaign</th>
                    <th className="text-left py-4 px-6 font-bold text-gray-900">Amount</th>
                    <th className="text-left py-4 px-6 font-bold text-gray-900">
                      Status
                      <Tooltip content="Paid: Payment received. Unpaid: Payment pending." position="right">
                        <FiInfo className="inline-block ml-2 w-4 h-4 text-gray-400 hover:text-blue-600 transition-colors cursor-help" />
                      </Tooltip>
                    </th>
                    <th className="text-left py-4 px-6 font-bold text-gray-900">Issue Date</th>
                    <th className="text-left py-4 px-6 font-bold text-gray-900">
                      Due Date
                      <Tooltip content="Payment is due within 30 days of invoice issue date" position="right">
                        <FiClock className="inline-block ml-2 w-4 h-4 text-gray-400 hover:text-blue-600 transition-colors cursor-help" />
                      </Tooltip>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice, index) => {
                    const isOverdue = invoice.status === 'unpaid' && new Date(invoice.dueDate) < new Date();
                    return (
                      <tr 
                        key={invoice.id} 
                        className={`border-b border-gray-50 hover:bg-gray-50 transition-colors animate-fade-in ${
                          isOverdue ? 'bg-red-50/50' : ''
                        }`}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <td className="py-4 px-6 text-gray-700 font-mono text-sm">{invoice.id}</td>
                        <td className="py-4 px-6 text-gray-900 font-semibold">{invoice.campaignName}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <FiDollarSign className="w-4 h-4 text-gray-400 mr-1" />
                            <span className="text-gray-900 font-bold">€{invoice.amount.toFixed(2)}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                              invoice.status === 'paid'
                                ? 'bg-green-100 text-green-800'
                                : isOverdue
                                ? 'bg-red-100 text-red-800'
                                : 'bg-orange-100 text-orange-800'
                            }`}
                          >
                            {invoice.status === 'paid' ? 'Paid' : isOverdue ? 'Overdue' : 'Unpaid'}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-gray-600">
                          {format(new Date(invoice.issueDate), 'MMM dd, yyyy')}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            <span className={`text-gray-600 ${isOverdue ? 'text-red-600 font-semibold' : ''}`}>
                              {format(new Date(invoice.dueDate), 'MMM dd, yyyy')}
                            </span>
                            {isOverdue && (
                              <Tooltip content="This invoice is overdue. Please make payment as soon as possible.">
                                <FiAlertTriangle className="w-4 h-4 text-red-500" />
                              </Tooltip>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
