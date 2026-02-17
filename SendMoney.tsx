
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { TransactionType, TransactionStatus } from '../types';

const SendMoney: React.FC = () => {
  const navigate = useNavigate();
  const { addTransaction } = useApp();
  const [step, setStep] = useState<'details' | 'pin' | 'success'>('details');
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseFloat(amount) > 0 && recipient) setStep('pin');
  };

  const handlePinSubmit = () => {
    // Simulate transaction processing
    setStep('success');
    addTransaction({
      id: `TX${Math.floor(Math.random() * 1000)}`,
      title: recipient,
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0],
      type: TransactionType.SENT,
      status: TransactionStatus.SUCCESS,
      category: 'Transfer',
      recipient,
      note
    });
  };

  if (step === 'success') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white dark:bg-slate-900 text-center animate-fadeIn">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
          <i className="fa-solid fa-check text-5xl animate-bounce"></i>
        </div>
        <h2 className="text-3xl font-bold mb-2">Transfer Successful</h2>
        <p className="text-slate-500 mb-8">You've successfully sent money to {recipient}</p>
        
        <div className="w-full bg-slate-50 dark:bg-slate-800 p-6 rounded-3xl mb-12">
          <div className="flex justify-between mb-3 text-sm">
            <span className="text-slate-400">Amount Sent</span>
            <span className="font-bold">${parseFloat(amount).toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-3 text-sm">
            <span className="text-slate-400">To</span>
            <span className="font-bold">{recipient}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Date</span>
            <span className="font-bold">{new Date().toLocaleDateString()}</span>
          </div>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-100"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 flex flex-col">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/')} className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-xl font-bold">Send Money</h2>
      </div>

      {step === 'details' ? (
        <form onSubmit={handleSubmit} className="space-y-6 flex-1">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500">To (UPI ID or Name)</label>
            <input
              type="text"
              placeholder="e.g. sarah@payflow"
              className="w-full p-4 bg-slate-100 dark:bg-slate-700 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl font-bold text-slate-400">$</span>
              <input
                type="number"
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-8 bg-slate-100 dark:bg-slate-700 border-none rounded-3xl text-4xl font-bold focus:ring-2 focus:ring-blue-500 outline-none text-center"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500">Note (Optional)</label>
            <input
              type="text"
              placeholder="What's this for?"
              className="w-full p-4 bg-slate-100 dark:bg-slate-700 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="pt-8">
            <button
              type="submit"
              className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-100 active:scale-95 transition-transform"
            >
              Continue
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-8 flex-1 flex flex-col items-center pt-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Enter Secure PIN</h3>
            <p className="text-slate-500 text-sm">Please enter your 4-digit PayFlow PIN</p>
          </div>

          <div className="flex gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center">
                <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-8 w-full px-8 max-w-[300px]">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '✓'].map((key, i) => (
              <button 
                key={i} 
                onClick={() => key === '✓' ? handlePinSubmit() : null}
                className="w-16 h-16 text-2xl font-bold text-slate-700 dark:text-white flex items-center justify-center rounded-full hover:bg-slate-100 active:bg-blue-100"
              >
                {key}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SendMoney;
