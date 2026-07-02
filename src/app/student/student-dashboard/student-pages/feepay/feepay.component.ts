import {
  Component, OnInit, AfterViewInit, OnDestroy,
  ViewEncapsulation, ChangeDetectionStrategy, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Transaction {
  date: string; amount: number; method: string;
  txnId: string; status: string; statusClass: string;
}
interface YearPlan {
  year: string; sem1: number; sem2: number; total: number;
  status: string; statusClass: string;
  sem1Label: string; sem2Label: string;
  sem1Status: string; sem2Status: string;
  pct: number; active: boolean;
}
interface OverBall { cls: string; label: string; }

@Component({
  selector: 'app-feepay',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feepay.component.html',
  styleUrls: ['./feepay.component.css'],
  encapsulation: ViewEncapsulation.Emulated,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeepayComponent implements OnInit, AfterViewInit, OnDestroy {

  todayDate = new Date();
  academicYears = ['2023-2024', '2024-2025', '2025-2026', '2026-2027'];
  selectedYear = '2025-2026';
  selectedSem = 1;
  totalYearFee = 100000;
  semFee = 50000;
  paidAmount = 25000;

  get remainingAmount() { return this.semFee - this.paidAmount; }
  dueDate = '30 Jun 2026';
  get paymentPercent() { return Math.min((this.paidAmount / this.semFee) * 100, 100); }
  daysRemaining = 60;
  get dailyRequired() { return this.remainingAmount / this.daysRemaining; }
  get monthlyRequired() { return this.dailyRequired * 30; }
  get semRequired() { return this.semFee; }

  overBalls: OverBall[] = [];
  quickAmounts = [5000, 10000, 12000, 25000];
  payAmount: number | null = null;
  selectedMethod: string | null = null;

  private barChart: any = null;
  private pieChart: any = null;
  private chartInitTimer: ReturnType<typeof setTimeout> | null = null;
  private chartsInitialized = false;

  yearPlan: YearPlan[] = [
    {
      year: '2023-2024', sem1: 25000, sem2: 25000, total: 50000,
      status: 'Completed', statusClass: 'completed',
      sem1Label: 'Paid', sem1Status: 'paid',
      sem2Label: 'Paid', sem2Status: 'paid',
      pct: 100, active: false
    },
    {
      year: '2024-2025', sem1: 25000, sem2: 25000, total: 50000,
      status: 'Completed', statusClass: 'completed',
      sem1Label: 'Paid', sem1Status: 'paid',
      sem2Label: 'Paid', sem2Status: 'paid',
      pct: 100, active: false
    },
    {
      year: '2025-2026', sem1: 25000, sem2: 25000, total: 50000,
      status: 'Ongoing', statusClass: 'ongoing',
      sem1Label: 'Due', sem1Status: 'due',
      sem2Label: 'Upcoming', sem2Status: 'upcoming',
      pct: 48, active: true
    },
    {
      year: '2026-2027', sem1: 25000, sem2: 25000, total: 50000,
      status: 'Upcoming', statusClass: 'upcoming',
      sem1Label: 'Upcoming', sem1Status: 'upcoming',
      sem2Label: 'Upcoming', sem2Status: 'upcoming',
      pct: 0, active: false
    }
  ];

  transactions: Transaction[] = [
    { date: '15 Jan 2026', amount: 25000, method: 'Google Pay',  txnId: 'GPY2601151234',  status: 'Success', statusClass: 'success' },
    { date: '10 Aug 2025', amount: 25000, method: 'PhonePe',     txnId: 'PPE2508105678',  status: 'Success', statusClass: 'success' },
    { date: '05 Feb 2025', amount: 25000, method: 'Net Banking',  txnId: 'NB202502059012', status: 'Success', statusClass: 'success' },
    { date: '12 Jul 2024', amount: 25000, method: 'Google Pay',  txnId: 'GPY2407123456',  status: 'Success', statusClass: 'success' },
    { date: '08 Jan 2024', amount: 25000, method: 'VISA',         txnId: 'VSA2401087890',  status: 'Success', statusClass: 'success' },
  ];

  constructor(private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.buildOverBalls();
  }

  ngAfterViewInit() {
    this.chartInitTimer = setTimeout(() => {
      import('chart.js').then(({ Chart, registerables }) => {
        Chart.register(...registerables);
        this.initBarChart(Chart);
        this.initPieChart(Chart);
        this.drawArc();
        this.chartsInitialized = true;
        this.cdr.markForCheck();
      });
    }, 100);
  }

  ngOnDestroy() {
    if (this.chartInitTimer !== null) {
      clearTimeout(this.chartInitTimer);
    }
    if (this.barChart) {
      this.barChart.destroy();
      this.barChart = null;
    }
    if (this.pieChart) {
      this.pieChart.destroy();
      this.pieChart = null;
    }
  }

  buildOverBalls() {
    const totalBalls = 10;
    const paidBalls  = Math.floor((this.paidAmount / this.semFee) * totalBalls);
    this.overBalls   = [];
    for (let i = 0; i < totalBalls; i++) {
      if (i < paidBalls) {
        this.overBalls.push({ cls: 'paid',    label: `₹${(this.semFee / totalBalls * (i + 1)).toLocaleString('en-IN')} paid` });
      } else if (i === paidBalls) {
        this.overBalls.push({ cls: 'today',   label: `Today's Target: ₹${Math.ceil(this.dailyRequired).toLocaleString('en-IN')}` });
      } else {
        this.overBalls.push({ cls: 'pending', label: `₹${(this.semFee / totalBalls * (i + 1)).toLocaleString('en-IN')} remaining` });
      }
    }
  }
  selectYear(yr: string) {
    this.selectedYear = yr;
    const idx = this.academicYears.indexOf(yr);
    if (idx <= 1)        this.paidAmount = 50000;
    else if (idx === 2)  this.paidAmount = 25000;
    else                 this.paidAmount = 0;
    this.buildOverBalls();
    this.refreshCharts();
    this.drawArc();
    this.cdr.markForCheck();
  }
  selectSem(sem: number) {
    this.selectedSem = sem;
    this.paidAmount  = sem === 1 ? 25000 : 0;
    this.dueDate     = sem === 1 ? '30 Jun 2026' : '15 Dec 2026';
    this.buildOverBalls();
    this.refreshCharts();
    this.drawArc();
    this.cdr.markForCheck();
  }

  private initBarChart(Chart: any) {
    const canvas = document.getElementById('barChart') as HTMLCanvasElement;
    if (!canvas) return;
    // hot reload
    if (this.barChart) { this.barChart.destroy(); }
    this.barChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Paid',
            data: [25000, 0, 0, 0, 0, 0],
            backgroundColor: 'rgba(102,187,106,0.7)',
            borderColor: '#66bb6a', borderWidth: 1, borderRadius: 6
          },
          {
            label: 'Remaining',
            data: [0, 4166, 4167, 4167, 4167, 8333],
            backgroundColor: 'rgba(124,77,255,0.3)',
            borderColor: 'rgba(124,77,255,0.6)', borderWidth: 1, borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 400 },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (ctx: any) => `₹${(ctx.raw as number).toLocaleString('en-IN')}` } }
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } } },
          y: {
            grid: { color: 'rgba(255,255,255,0.05)' },
            ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 11 }, callback: (v: any) => `₹${(Number(v) / 1000).toFixed(0)}k` },
            beginAtZero: true
          }
        }
      }
    });
  }

  private initPieChart(Chart: any) {
    const canvas = document.getElementById('pieChart') as HTMLCanvasElement;
    if (!canvas) return;
    if (this.pieChart) { this.pieChart.destroy(); }
    this.pieChart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Tuition', 'Hostel', 'Exam', 'Other'],
        datasets: [{
          data: [30000, 10000, 5000, 5000],
          backgroundColor: ['#4FC3F7', '#81C784', '#FFB74D', '#F06292'],
          borderColor: 'rgba(255,255,255,0.05)',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        animation: { duration: 400 },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (ctx: any) => `₹${(ctx.raw as number).toLocaleString('en-IN')}` } }
        }
      }
    });
  }

  refreshCharts() {
    if (!this.barChart) return;
    this.barChart.data.datasets[0].data = [this.paidAmount, 0, 0, 0, 0, 0];
    const monthly = this.remainingAmount / 6;
    this.barChart.data.datasets[1].data = [0, monthly, monthly, monthly, monthly, monthly];
    this.barChart.update('active');
  }

  getMethodLabel(): string {
    const labels: { [k: string]: string } = {
      gpay: 'Google Pay', phonepe: 'PhonePe',
      visa: 'VISA Card', paypal: 'PayPal', netbank: 'Net Banking'
    };
    return this.selectedMethod ? labels[this.selectedMethod] : '';
  }

  selectMethod(method: string) {
    this.selectedMethod = method;
    this.cdr.markForCheck();
  }

  setAmount(amount: number) {
    this.payAmount = amount;
    this.cdr.markForCheck();
  }

  onAmountChange() {
    this.cdr.markForCheck();
  }

  navigateToPayment() {
    if (!this.payAmount || !this.selectedMethod) return;
    const urls: { [k: string]: string } = {
      gpay:    `https://pay.google.com/gp/p/ui/pay?pa=9042804376@okaxis&pn=Abishek&am=${this.payAmount}&cu=INR`,
      phonepe: `https://phon.pe/r_money?amount=${this.payAmount}`,
      visa:    `https://www.visa.com/pay`,
      paypal:  `https://www.paypal.com/paypalme/abishek/${this.payAmount}`,
      netbank: `https://www.onlinesbi.sbi/sbijava/index.html`
    };
    window.open(urls[this.selectedMethod], '_blank');
  }

  exportHistory() {
    const rows = [
      ['Date', 'Amount', 'Method', 'Transaction ID', 'Status'],
      ...this.transactions.map(t => [t.date, t.amount, t.method, t.txnId, t.status])
    ];
    const csvContent = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url;
    a.download = `fee_history_${this.selectedYear}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  private drawArc() {
    const svg = document.getElementById('arcSvg');
    if (!svg) return;
    svg.innerHTML = '';
    const SEGS = 10, cx = 100, cy = 100, R = 82, r = 54, GAP = 3;
    const START = -210, SPAN = 240;
    const paidSegs = Math.floor((this.paidAmount / this.semFee) * SEGS);
    const segSpan  = (SPAN - GAP * SEGS) / SEGS;
    const toRad = (d: number) => d * Math.PI / 180;
    const pt = (deg: number, radius: number): [number, number] =>
      [cx + radius * Math.cos(toRad(deg)), cy + radius * Math.sin(toRad(deg))];
    for (let i = 0; i < SEGS; i++) {
      const a1 = START + i * (segSpan + GAP), a2 = a1 + segSpan;
      const [ox1, oy1] = pt(a1, R), [ox2, oy2] = pt(a2, R);
      const [ix1, iy1] = pt(a2, r), [ix2, iy2] = pt(a1, r);
      const d = `M${ox1} ${oy1} A${R} ${R} 0 0 1 ${ox2} ${oy2} L${ix1} ${iy1} A${r} ${r} 0 0 0 ${ix2} ${iy2}Z`;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill',
        i < paidSegs   ? '#1D9E75' :
        i === paidSegs ? '#FAC775' :
        'rgba(255,255,255,0.06)'
      );
      path.setAttribute('stroke',
        i < paidSegs ? '#0F6E56' : 'rgba(255,255,255,0.08)'
      );
      path.setAttribute('stroke-width', '1');
      svg.appendChild(path);
    }
  }

  trackByIndex(index: number) { return index; }
  trackByTxnId(_: number, tx: Transaction) { return tx.txnId; }
  trackByYear(_: number, plan: YearPlan)   { return plan.year; }
}
