import React from 'react';

export default function KpiCard({
  title,
  value,
  subtitle,
  icon,
  iconBg = 'bg-slate-100',
  iconColor = 'text-slate-700',
  accentClass = 'border-slate-200',
  indicatorDir,
  indicatorValue,
  indicatorLabel,
  detail,
  className = '',
}) {
  const arrow = indicatorDir === 'up' ? '▲' : indicatorDir === 'down' ? '▼' : '';
  const arrowColor = indicatorDir === 'up'
    ? 'text-emerald-600'
    : indicatorDir === 'down'
    ? 'text-rose-600'
    : 'text-slate-500';

  return (
    <div className={`rounded-3xl border ${accentClass} bg-white p-5 shadow-sm ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconBg} ${iconColor}`}>
          {icon}
        </div>
      </div>

      {subtitle && <p className="mt-3 text-sm text-slate-500">{subtitle}</p>}

      {(indicatorValue || indicatorLabel || detail) && (
        <div className="mt-4 space-y-2">
          {indicatorValue && (
            <div className={`flex items-center text-sm font-semibold ${arrowColor}`}>
              {arrow && <span className="mr-2">{arrow}</span>}
              <span>{indicatorValue}</span>
            </div>
          )}
          {indicatorLabel && <p className="text-sm text-slate-500">{indicatorLabel}</p>}
          {detail && <div className="text-sm text-slate-500">{detail}</div>}
        </div>
      )}
    </div>
  );
}
