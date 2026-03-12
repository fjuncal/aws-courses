import React from 'react';

export const Heading = ({ children, level = 2 }: { children: React.ReactNode; level?: 2 | 3 | 4 }) => {
  const Tag = `h${level}` as any;
  const classes = {
    2: 'text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-10 mb-5 tracking-tight border-b border-slate-200 dark:border-slate-800 pb-2',
    3: 'text-xl font-medium text-slate-800 dark:text-slate-200 mt-8 mb-4',
    4: 'text-lg font-medium text-slate-700 dark:text-slate-300 mt-6 mb-3',
  };
  return <Tag className={classes[level]}>{children}</Tag>;
};

export const Paragraph = ({ children }: { children: React.ReactNode }) => (
  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-5">{children}</p>
);

export const List = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="list-disc list-outside ml-6 text-slate-600 dark:text-slate-400 space-y-2 mb-6">
    {items.map((item, i) => <li key={i}>{item}</li>)}
  </ul>
);

export const ServiceCard = ({ name, description, icon: Icon }: { name: string; description: React.ReactNode; icon?: any }) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
    <div className="flex items-center gap-3 mb-3">
      {Icon && <div className="p-2 bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-lg"><Icon size={20} /></div>}
      <h3 className="font-semibold text-slate-900 dark:text-slate-100">{name}</h3>
    </div>
    <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-grow">{description}</div>
  </div>
);

export const ServiceGrid = ({ children }: { children: React.ReactNode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
    {children}
  </div>
);

export const Callout = ({ title, children, type = 'info' }: { title?: string; children: React.ReactNode; type?: 'info' | 'warning' | 'success' }) => {
  const colors = {
    info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/30 text-blue-900 dark:text-blue-300',
    warning: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-900/30 text-amber-900 dark:text-amber-300',
    success: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-900/30 text-emerald-900 dark:text-emerald-300',
  };
  return (
    <div className={`p-5 rounded-xl border ${colors[type]} mb-6`}>
      {title && <h4 className="font-semibold mb-2">{title}</h4>}
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
};

export const Table = ({ headers, rows }: { headers: string[], rows: React.ReactNode[][] }) => (
  <div className="overflow-x-auto mb-8 border border-slate-200 dark:border-slate-800 rounded-xl">
    <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
      <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 font-medium border-b border-slate-200 dark:border-slate-800">
        <tr>
          {headers.map((h, i) => (
            <th key={i} className="px-4 py-3">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
            {row.map((cell, j) => (
              <td key={j} className="px-4 py-3">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
