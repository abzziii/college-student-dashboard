import { Component, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { FormsModule }       from '@angular/forms';

type Day        = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
type PeriodType = 'Theory' | 'Lab' | 'Seminar';
type AttStatus  = 'Present' | 'Absent';
type ViewKey    = 'subject' | 'day' | 'monthly' | 'overall';

interface AttRecord {
  date:    string;
  day:     Day;
  subject: string;
  code:    string;
  type:    PeriodType;
  status:  AttStatus;
}

interface SubjectInfo {
  name:    string;
  code:    string;
  type:    PeriodType;
  color:   string;
  present: number;
  total:   number;
  pct:     number;
}

interface DayStat {
  full:    Day;
  short:   string;
  present: number;
  total:   number;
  pct:     number;
  color:   string;
  label:   string;
  isToday: boolean;
}

interface MonthData {
  month:   string;
  present: number;
  absent:  number;
  total:   number;
}

@Component({
  selector:    'app-attadance',
  standalone:  true,
  imports:     [CommonModule, FormsModule],
  templateUrl: './attadance.component.html',
  styleUrl:    './attadance.component.css',
})
export class AttadanceComponent implements OnInit {

    private getDayName(dateStr: string): Day {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long'
    }) as Day;
  }

  readonly years      = ['2023–2024', '2024–2025', '2025–2026', '2026–2027'];
  readonly subFilters = ['All', 'Theory', 'Lab', 'Seminar'];

  readonly viewOptions: { key: ViewKey; label: string }[] = [
    { key: 'subject', label: 'Day and Subject-Wise' },
    { key: 'monthly', label: 'Monthly'      },
    { key: 'overall', label: 'Overall'      },
  ];

  readonly OVERALL_C = 2 * Math.PI * 34;
  readonly DAY_C     = 2 * Math.PI * 22;
  readonly SUB_C     = 2 * Math.PI * 24;

  readonly allRecords: AttRecord[] = [
    { date:'2026-01-06', day:'Monday',    subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-01-06', day:'Monday',    subject:'Network Security',code:'CS502', type:'Theory',  status:'Present' },
    { date:'2026-01-06', day:'Monday',    subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Absent'  },
    { date:'2026-01-07', day:'Tuesday',   subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Present' },
    { date:'2026-01-07', day:'Tuesday',   subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Present' },
    { date:'2026-01-07', day:'Tuesday',   subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Present' },
    { date:'2026-01-08', day:'Wednesday', subject:'Object Oriented Software Engineering',  code:'CS505', type:'Theory',  status:'Present' },
    { date:'2026-01-08', day:'Wednesday', subject:'Data Warehouse',   code:'CS501', type:'Theory',  status:'Absent'  },
    { date:'2026-01-08', day:'Wednesday', subject:'Network Security', code:'CS502', type:'Theory',  status:'Present' },
    { date:'2026-01-08', day:'Wednesday', subject:'VCE Theory', code:'CS503', type:'Seminar', status:'Present' },
    { date:'2026-01-09', day:'Thursday',  subject:'Data Warehouse',   code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-01-09', day:'Thursday',  subject:'Object Oriented Software Engineering',  code:'CS505', type:'Theory',  status:'Present' },
    { date:'2026-01-09', day:'Thursday',  subject:'Network Security', code:'CS502', type:'Seminar', status:'Absent'  },
    { date:'2026-01-10', day:'Friday',    subject:'VCE Theory', code:'CS503', type:'Theory',  status:'Present' },
    { date:'2026-01-10', day:'Friday',    subject:'Data Warehouse',   code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-01-10', day:'Friday',    subject:'Object Oriented Software Engineering',  code:'CS505', type:'Theory',  status:'Present' },
    { date:'2026-01-10', day:'Friday',    subject:'VCE Lab',          code:'CS504', type:'Lab',     status:'Absent'  },
    { date:'2026-02-03', day:'Monday',    subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-02-03', day:'Monday',    subject:'Network Security',code:'CS502', type:'Theory',  status:'Present' },
    { date:'2026-02-03', day:'Monday',    subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Present' },
    { date:'2026-02-04', day:'Tuesday',   subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Absent'  },
    { date:'2026-02-04', day:'Tuesday',   subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Present' },
    { date:'2026-02-05', day:'Wednesday', subject:'Object Oriented Software Engineering', code:'CS505', type:'Theory',  status:'Present' },
    { date:'2026-02-05', day:'Wednesday', subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-02-06', day:'Thursday',  subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Absent'  },
    { date:'2026-02-06', day:'Thursday',  subject:'Object Oriented Software Engineering', code:'CS505', type:'Theory',  status:'Present' },
    { date:'2026-02-07', day:'Friday',    subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Present' },
    { date:'2026-02-07', day:'Friday',    subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Present' },
    { date:'2026-03-03', day:'Monday',    subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-03-03', day:'Monday',    subject:'Network Security',code:'CS502', type:'Theory',  status:'Absent'  },
    { date:'2026-03-04', day:'Tuesday',   subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Present' },
    { date:'2026-03-04', day:'Tuesday',   subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Present' },
    { date:'2026-03-05', day:'Wednesday', subject:'Object Oriented Software Engineering', code:'CS505', type:'Theory',  status:'Present' },
    { date:'2026-03-05', day:'Wednesday', subject:'Network Security',code:'CS502', type:'Theory',  status:'Present' },
    { date:'2026-03-06', day:'Thursday',  subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-03-06', day:'Thursday',  subject:'Object Oriented Software Engineering', code:'CS505', type:'Theory',  status:'Present' },
    { date:'2026-03-07', day:'Friday',    subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Absent'  },
    { date:'2026-03-07', day:'Friday',    subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Present' },
    { date:'2026-04-07', day:'Monday',    subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-04-07', day:'Monday',    subject:'Network Security',code:'CS502', type:'Theory',  status:'Present' },
    { date:'2026-04-08', day:'Tuesday',   subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Present' },
    { date:'2026-04-08', day:'Tuesday',   subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Present' },
    { date:'2026-04-09', day:'Wednesday', subject:'Object Oriented Software Engineering', code:'CS505', type:'Theory',  status:'Absent'  },
    { date:'2026-04-09', day:'Wednesday', subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-04-10', day:'Thursday',  subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-04-10', day:'Thursday',  subject:'Network Security',code:'CS502', type:'Seminar', status:'Present' },
    { date:'2026-04-11', day:'Friday',    subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Present' },
    { date:'2026-04-11', day:'Friday',    subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Absent'  },
    { date:'2026-04-28', day:'Monday',    subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-04-28', day:'Monday',    subject:'Network Security',code:'CS502', type:'Theory',  status:'Present' },
    { date:'2026-04-29', day:'Tuesday',   subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Present' },
    { date:'2026-04-29', day:'Tuesday',   subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Absent'  },
    { date:'2026-04-30', day:'Wednesday', subject:'Object Oriented Software Engineering', code:'CS505', type:'Theory',  status:'Present' },
    { date:'2026-04-30', day:'Wednesday', subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-05-01', day:'Thursday',  subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
    { date:'2026-05-01', day:'Thursday',  subject:'Network Security',code:'CS502', type:'Theory',  status:'Present' },
    { date:'2026-05-02', day:'Friday',    subject:'VCE Theory',code:'CS503', type:'Theory',  status:'Present' },
    { date:'2026-05-02', day:'Friday',    subject:'VCE Lab',         code:'CS504', type:'Lab',     status:'Present' },
    // next week
{ date:'2026-05-04', day:'Monday',    subject:'Data Warehouse',  code:'CS501', type:'Theory',  status:'Present' },
{ date:'2026-05-04', day:'Monday',    subject:'Network Security',code:'CS502', type:'Theory',  status:'Present' },
  ];

  readonly subjectMeta: { name: string; code: string; type: PeriodType; color: string }[] = [
    { name: 'Data Warehouse',   code: 'CS501', type: 'Theory', color: '#a29bfe' },
    { name: 'Network Security', code: 'CS502', type: 'Theory', color: '#ff6b6b' },
    { name: 'VCE Lab',          code: 'CS504', type: 'Lab',    color: '#3ddc84' },
    { name: 'VCE Theory', code: 'CS503', type: 'Theory', color: '#e17055' },
    { name: 'Object Oriented Software Engineering',  code: 'CS505', type: 'Theory', color: '#56c8f0' },
    
  ];

  readonly monthlyData: MonthData[] = [
    { month: 'Jan', present: 12, absent: 5, total: 17 },
    { month: 'Feb', present: 10, absent: 3, total: 13 },
    { month: 'Mar', present: 11, absent: 2, total: 13 },
    { month: 'Apr', present: 9,  absent: 3, total: 12 },
    { month: 'May', present: 0,  absent: 0, total: 1  },
    { month: 'Jun', present: 0,  absent: 0, total: 1  },
  ];

  selectedYear      = '2025–2026';
  yearOpen          = false;
  activeView: ViewKey = 'subject';
  subFilter         = 'All';
  detailSubjectFilter = 'All';
  detailTypeFilter: 'All' | 'Present' | 'Absent' = 'All';
  selectedSubj: SubjectInfo | null = null;
  filteredRecords: AttRecord[] = [];
  selectedMonth: string | null = null;

  readonly today = new Date('2026-05-04');
  selectedNavDate: Date = new Date('2026-05-04');

  readonly availableWeeks: string[] = [
   '2026-01-05',
  '2026-02-02',
  '2026-03-02',
  '2026-04-06',
  '2026-04-27',
  '2026-05-04',
  ];

  // ── Local date string (fixes IST timezone bug)
  private toLocalDateStr(d: Date): string {
    const y   = d.getFullYear();
    const m   = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  get currentWeekIndex(): number {
    const wStart = this.toLocalDateStr(this.weekStartOf);
    const idx = this.availableWeeks.indexOf(wStart);
    return idx !== -1 ? idx : this.availableWeeks.length - 1;
  }

  get weekRangeLabel(): string {
    const wStart = new Date(this.weekStartOf);
    const wEnd   = new Date(wStart);
    wEnd.setDate(wStart.getDate() + 4);
    const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    return `${fmt(wStart)} – ${fmt(wEnd)}  ·  Week ${this.currentWeekIndex + 1} of ${this.availableWeeks.length}`;
  }

  get selectedDayLabel(): string {
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const d = this.selectedNavDate;
    return `${days[d.getDay()]}, ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`;
  }

  get totalPeriods():   number { return this.allRecords.length; }
  get periodsPresent(): number { return this.allRecords.filter(r => r.status === 'Present').length; }
  get overallPct():     number { return Math.round((this.periodsPresent / this.totalPeriods) * 100); }

  get currentMonthPct(): number {
   const aprilRec = this.allRecords.filter(r => r.date.startsWith('2026-04'));
    const pres = aprilRec.filter(r => r.status === 'Present').length;
    return aprilRec.length ? Math.round((pres / aprilRec.length) * 100) : 0;
  }

  get subjects(): SubjectInfo[] {
    return this.subjectMeta.map(meta => {
      const recs    = this.allRecords.filter(r => r.subject === meta.name);
      const present = recs.filter(r => r.status === 'Present').length;
      const total   = recs.length;
      const pct     = total ? Math.round((present / total) * 100) : 0;
      return { ...meta, present, total, pct };
    });
  }

  get filteredSubjects(): SubjectInfo[] {
    if (this.subFilter === 'All') return this.subjects;
    return this.subjects.filter(s => s.type === this.subFilter);
  }

  get weekStartOf(): Date {
    const d = new Date(this.selectedNavDate);
    const day = d.getDay();
    d.setDate(d.getDate() - (day - 1));
    return d;
  }

  get weekEndOf(): Date {
    const d = new Date(this.weekStartOf);
    d.setDate(d.getDate() + 4);
    return d;
  }

  get selectedDayIndex(): number {
    const day = this.selectedNavDate.getDay();
    return day - 1;
  }

  get canGoWeekBack(): boolean {
    return this.currentWeekIndex > 0;
  }

  get canGoWeekForward(): boolean {
    return this.currentWeekIndex < this.availableWeeks.length - 1;
  }

  isFutureDay(dayIndex: number): boolean {
    const d = new Date(this.weekStartOf);
    d.setDate(d.getDate() + dayIndex);
    return d > this.today;
  }

  selectNavDay(dayIndex: number): void {
    if (this.isFutureDay(dayIndex)) return;
    const d = new Date(this.weekStartOf);
    d.setDate(d.getDate() + dayIndex);
    this.selectedNavDate = d;
  }

  navigateWeek(dir: 1 | -1): void {
    const newIdx = this.currentWeekIndex + dir;
    if (newIdx < 0 || newIdx >= this.availableWeeks.length) return;
    this.selectedNavDate = new Date(this.availableWeeks[newIdx]);
  }

  // ── KEY CHANGE: both 'subject' AND 'monthly' use week/day filter
  get subjectsForSelectedDay(): SubjectInfo[] {
    const selectedDateStr = this.toLocalDateStr(this.selectedNavDate);
    return this.subjectMeta.map(meta => {
      const recs    = this.allRecords.filter(r =>
        r.subject === meta.name && r.date === selectedDateStr
      );
      const present = recs.filter(r => r.status === 'Present').length;
      const total   = recs.length;
      const pct     = total ? Math.round((present / total) * 100) : 0;
      return { ...meta, present, total, pct };
    });
  }

  get filteredSubjectsForDay(): SubjectInfo[] {
    const base = this.subjectsForSelectedDay;
    if (this.subFilter === 'All') return base;
    return base.filter(s => s.type === this.subFilter);
  }

  // ── KEY CHANGE: 'overall' only shows all-time, others use week filter
  get dayStats(): DayStat[] {
    const days: { full: Day; short: string }[] = [
      { full: 'Monday',    short: 'Mon' },
      { full: 'Tuesday',   short: 'Tue' },
      { full: 'Wednesday', short: 'Wed' },
      { full: 'Thursday',  short: 'Thu' },
      { full: 'Friday',    short: 'Fri' },
    ];

    const useWeekFilter = this.activeView !== 'overall';
    const wStart = new Date(this.weekStartOf);

    return days.map((d, i) => {
      let recs: AttRecord[];

      if (useWeekFilter) {
        const dayDate = new Date(wStart);
        dayDate.setDate(wStart.getDate() + i);
        const dayDateStr = this.toLocalDateStr(dayDate);
        recs = this.allRecords.filter(r => r.date === dayDateStr);
      } else {
        recs = this.allRecords.filter(r => r.day === d.full);
      }

      const present = recs.filter(r => r.status === 'Present').length;
      const total   = recs.length;
      const pct     = total ? Math.round((present / total) * 100) : 0;
      const color   = pct >= 80 ? '#3ddc84' : pct >= 60 ? '#fdcb6e' : '#ff6b6b';
      const label   = pct >= 80 ? 'Good'    : pct >= 60 ? 'Average' : total === 0 ? '—' : 'Low';

      const isToday = useWeekFilter
        ? this.selectedDayIndex === i
        : d.full === 'Thursday';

      return { ...d, present, total, pct, color, label, isToday };
    });
  }

  getRingOffset(pct: number):    number { return this.OVERALL_C * (1 - pct / 100); }
  getDayRingOffset(pct: number): number { return this.DAY_C     * (1 - pct / 100); }
  getSubRingOffset(pct: number): number { return this.SUB_C     * (1 - pct / 100); }

  selectYear(year: string): void { this.selectedYear = year; }

  setView(view: ViewKey): void {
    this.activeView = view;
    this.selectedMonth = null;
    this.applyDetailFilter();
  }

  selectSubject(s: SubjectInfo): void {
    this.selectedSubj = s;
    this.detailSubjectFilter = s.name;
    this.applyDetailFilter();
  }

  setDetailType(t: 'All' | 'Present' | 'Absent'): void {
    this.detailTypeFilter = t;
    this.applyDetailFilter();
  }

  selectMonth(month: string): void {
    if (this.activeView !== 'monthly') return;
    this.selectedMonth = this.selectedMonth === month ? null : month;
    this.applyDetailFilter();
  }

  clearMonthFilter(): void {
    this.selectedMonth = null;
    this.selectedSubj  = null;
    this.applyDetailFilter();
  }

  applyDetailFilter(): void {
  const monthMap: { [key: string]: string } = {
  'Jan':'2026-01',  'Feb':'2026-02', 'Mar':'2026-03',
  'Apr':'2026-04',
  'May':'2026-05',
  'Jun':'2026-06'
};
    this.filteredRecords = this.allRecords
      .filter(r => {
        const subjectOk = this.detailSubjectFilter === 'All' || r.subject === this.detailSubjectFilter;
        const statusOk  = this.detailTypeFilter    === 'All' || r.status  === this.detailTypeFilter;
        const monthOk   = (this.activeView !== 'monthly' || !this.selectedMonth)
                          ? true
                          : r.date.startsWith(monthMap[this.selectedMonth] ?? '');
        return subjectOk && statusOk && monthOk;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  ngOnInit(): void {
    this.applyDetailFilter();
  }
}
