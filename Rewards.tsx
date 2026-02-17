
import React from 'react';

const Rewards: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto pb-24 p-6 bg-slate-50 dark:bg-slate-900">
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-[40px] p-8 text-white mb-8 shadow-xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Rewards</h2>
          <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
            <i className="fa-solid fa-trophy"></i>
          </div>
        </div>
        <div className="text-center">
          <p className="text-indigo-100 text-sm mb-1">Total Cashback Won</p>
          <h3 className="text-5xl font-black">$452.10</h3>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-6">Recent Scratch Cards</h3>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="aspect-square bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm flex flex-col items-center justify-center border-2 border-slate-100 dark:border-slate-700 cursor-pointer hover:scale-105 transition-transform group">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-3 group-hover:rotate-12 transition-transform">
              <i className="fa-solid fa-gift text-2xl text-indigo-600"></i>
            </div>
            <p className="text-xs font-bold text-slate-500">Tap to Scratch</p>
          </div>
        ))}
      </div>

      <section className="bg-white dark:bg-slate-800 p-6 rounded-[30px] border border-slate-100 dark:border-slate-700">
        <h4 className="font-bold mb-4">Refer & Earn</h4>
        <div className="flex gap-4 items-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0">
            <i className="fa-solid fa-user-plus text-blue-600 text-2xl"></i>
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold">Get $10 for every friend!</p>
            <p className="text-xs text-slate-400">Your friends get $5 on their first payment.</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl font-bold text-xs">Invite</button>
        </div>
      </section>
    </div>
  );
};

export default Rewards;
