import { ArrowUpRight, CheckCircle2, Clock3, Package, WalletCards } from 'lucide-react'
import type { Metric } from '../types/domain'

export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  return <div className="metric-grid">{metrics.map((metric) => <div className="metric-card" key={metric.label}><p>{metric.label}</p><strong>{metric.value}</strong><span className={metric.tone === 'warning' ? 'muted' : ''}>{metric.change}</span></div>)}</div>
}

export function Panel({ title, meta, children }: { title: string; meta?: string; children: React.ReactNode }) {
  return <section className="panel"><div className="panel-header"><h2>{title}</h2>{meta && <span>{meta}</span>}</div>{children}</section>
}

export function SalesChart() {
  const bars = [34, 47, 42, 65, 54, 75, 61, 92, 69, 78, 84, 100]
  return <><div className="chart">{bars.map((height, index) => <div className="chart-bar" key={index} style={{ height: `${height}%` }} />)}</div><div className="chart-labels"><span>Jan</span><span>Apr</span><span>Jul</span><span>Oct</span><span>Dec</span></div></>
}

export function OrderStatus({ status }: { status: 'Delivered' | 'Processing' | 'Pending' | 'Shipped' }) {
  const tone = status === 'Delivered' ? 'green' : status === 'Pending' ? 'orange' : 'gray'
  const Icon = status === 'Delivered' ? CheckCircle2 : status === 'Processing' ? Package : status === 'Pending' ? Clock3 : ArrowUpRight
  return <span className={`status ${tone}`}><Icon size={12} style={{ marginRight: 4 }} />{status}</span>
}

export function FinanceGlyph() { return <WalletCards size={19} strokeWidth={1.6} /> }
