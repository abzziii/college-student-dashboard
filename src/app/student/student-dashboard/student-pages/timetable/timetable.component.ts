import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { FormsModule }       from '@angular/forms';

type Day        = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
type PeriodType = 'Theory' | 'Lab' | 'Seminar';
type ViewFilter = 'all' | 'theory' | 'lab' | 'seminar';

interface ScheduleEntry {
  day:     Day;
  time:    string;
  subject: string;
  room:    string;
  type:    PeriodType;
}

interface SemesterMeta {
  num:   string;
  years: string;
  year:  string;
  sub:   string;
}

interface SubjectLoad {
  subject: string;
  total:   number;
  pct:     number;
  color:   string;
}

interface WeekCell {
  cls:   string;
  abbr:  string;
  title: string;
}

interface WeekCol {
  short: string;
  cells: WeekCell[];
}

interface Insight {
  icon:    string;
  iconBg:  string;
  iconClr: string;
  html:    string;
}

@Component({
  selector:    'app-attadance',
  standalone:  true,
  imports:     [CommonModule, FormsModule],
  templateUrl: './timetable.component.html',
  styleUrl:    './timetable.component.css'
})
export class TimetableComponent implements OnInit {

  readonly schedule: ScheduleEntry[] = [
    { day: 'Monday',    time: '09:00 AM', subject: 'Data Warehouse',  room: 'Lab 201',  type: 'Theory'  },
    { day: 'Monday',    time: '10:00 AM', subject: 'Network Security', room: 'Room 301', type: 'Theory'  },
    { day: 'Monday',    time: '11:00 AM', subject: 'Machine Learning', room: 'Room 205', type: 'Theory'  },
    { day: 'Monday',    time: '02:00 PM', subject: 'Cloud Computing',  room: 'Room 102', type: 'Seminar' },
    { day: 'Tuesday',   time: '09:00 AM', subject: 'Machine Learning', room: 'Room 205', type: 'Theory'  },
    { day: 'Tuesday',   time: '10:00 AM', subject: 'VCE Lab',          room: 'Lab 104',  type: 'Lab'     },
    { day: 'Tuesday',   time: '11:00 AM', subject: 'VCE Lab',          room: 'Lab 104',  type: 'Lab'     },
    { day: 'Tuesday',   time: '02:00 PM', subject: 'Network Security', room: 'Room 301', type: 'Theory'  },
    { day: 'Tuesday',   time: '03:00 PM', subject: 'Data Warehouse',   room: 'Lab 201',  type: 'Theory'  },
    { day: 'Wednesday', time: '09:00 AM', subject: 'Cloud Computing',  room: 'Room 102', type: 'Theory'  },
    { day: 'Wednesday', time: '10:00 AM', subject: 'Data Warehouse',   room: 'Lab 201',  type: 'Theory'  },
    { day: 'Wednesday', time: '11:00 AM', subject: 'Network Security', room: 'Room 301', type: 'Theory'  },
    { day: 'Wednesday', time: '12:00 PM', subject: 'Machine Learning', room: 'Room 205', type: 'Seminar' },
    { day: 'Wednesday', time: '02:00 PM', subject: 'VCE Lab',          room: 'Lab 104',  type: 'Lab'     },
    { day: 'Wednesday', time: '03:00 PM', subject: 'VCE Lab',          room: 'Lab 104',  type: 'Lab'     },
    { day: 'Thursday',  time: '09:00 AM', subject: 'Data Warehouse',   room: 'Lab 201',  type: 'Theory'  },
    { day: 'Thursday',  time: '10:00 AM', subject: 'Cloud Computing',  room: 'Room 102', type: 'Theory'  },
    { day: 'Thursday',  time: '02:00 PM', subject: 'Network Security', room: 'Room 301', type: 'Seminar' },
    { day: 'Friday',    time: '09:00 AM', subject: 'Machine Learning', room: 'Room 205', type: 'Theory'  },
    { day: 'Friday',    time: '10:00 AM', subject: 'Data Warehouse',   room: 'Lab 201',  type: 'Theory'  },
    { day: 'Friday',    time: '11:00 AM', subject: 'Cloud Computing',  room: 'Room 102', type: 'Theory'  },
    { day: 'Friday',    time: '02:00 PM', subject: 'VCE Lab',          room: 'Lab 104',  type: 'Lab'     },
    { day: 'Friday',    time: '03:00 PM', subject: 'VCE Lab',          room: 'Lab 104',  type: 'Lab'     },
  ];

  readonly semesterMeta: SemesterMeta[] = [
    { num: 'I',    years: '2022–2023', year: '1st', sub: 'Academic schedule tracker — 2022-23 · Semester I'    },
    { num: 'II',   years: '2022–2023', year: '1st', sub: 'Academic schedule tracker — 2022-23 · Semester II'   },
    { num: 'III',  years: '2023–2024', year: '2nd', sub: 'Academic schedule tracker — 2023-24 · Semester III'  },
    { num: 'IV',   years: '2024–2025', year: '3rd', sub: 'Academic schedule tracker — 2024-25 · Semester IV'   },
    { num: 'V',    years: '2025–2026', year: '3rd', sub: 'Academic schedule tracker — 2025-26 · Semester V'    },
    { num: 'VI',   years: '2026–2027', year: '4th', sub: 'Academic schedule tracker — 2026-27 · Semester VI'   },
    { num: 'VII',  years: '2026–2027', year: '4th', sub: 'Academic schedule tracker — 2026-27 · Semester VII'  },
    { num: 'VIII', years: '2027–2028', year: '4th', sub: 'Academic schedule tracker — 2027-28 · Semester VIII' },
  ];

  readonly subjectColors: Record<string, string> = {
    'Data Warehouse':  '#7b6eef',
    'Network Security':'#ff6b6b',
    'VCE Lab':         '#3ddc84',
    'Machine Learning':'#e17055',
    'Cloud Computing': '#56c8f0',
  };

  readonly dayNames: Day[]    = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
  readonly dayShort: string[] = ['Mon','Tue','Wed','Thu','Fri'];
  readonly hourSlots: string[] = ['09:00 AM','10:00 AM','11:00 AM','02:00 PM','03:00 PM'];
  readonly todayDay: Day      = 'Thursday';

  readonly viewOptions = [
    { label: 'All Periods', value: 'all'     as ViewFilter },
    { label: 'Theory',      value: 'theory'  as ViewFilter },
    { label: 'Lab',         value: 'lab'     as ViewFilter },
    { label: 'Seminar',     value: 'seminar' as ViewFilter },
  ];

  readonly insights: Insight[] = [
    {
      icon:    '⚡',
      iconBg:  '#1a1040',
      iconClr: '#7b6eef',
      html:    '<span style="color:#e0e0f0;font-weight:500">Wednesday</span> is your busiest day — 6 classes back to back.',
    },
    {
      icon:    '▲',
      iconBg:  '#0d2e1a',
      iconClr: '#3ddc84',
      html:    'You have a <span style="color:#e0e0f0;font-weight:500">free slot at 11AM</span> today — good time to catch up.',
    },
    {
      icon:    '📅',
      iconBg:  '#2e1a0d',
      iconClr: '#e17055',
      html:    '<span style="color:#e0e0f0;font-weight:500">VCE Lab</span> is only on Tuesdays — don\'t miss it!',
    },
  ];


  currentSemIndex = 4;
  currentView: ViewFilter = 'all';
  selectedDay     = 'All';
  selectedSubject = 'All';
  selectedType    = 'All';
  //dd css states []
  dayOpen     = false;
  subjectOpen = false;
  typeOpen    = false;


  filteredSchedule: ScheduleEntry[] = [];

  get currentSemMeta(): SemesterMeta {
    return this.semesterMeta[this.currentSemIndex];
  }

  get labCount(): number {
    return this.schedule.filter(d => d.type === 'Lab').length;
  }

  get subjectList(): string[] {
    return Object.keys(this.subjectColors);
  }

  get todaySlots(): ScheduleEntry[] {
    return this.schedule.filter(d => d.day === this.todayDay);
  }

  get freeSlots(): number {
    return Math.max(0, this.hourSlots.length - this.todaySlots.length);
  }

  get subjectLoad(): SubjectLoad[] {
    const maxHours = 7;
    return Object.entries(this.subjectColors).map(([subject, color]) => {
      const total = this.schedule.filter(d => d.subject === subject).length;
      const pct   = Math.round((total / maxHours) * 100);
      return { subject, total, pct, color };
    });
  }

  get weekGrid(): WeekCol[] {
    return this.dayNames.map((dayFull, di) => {
      const daySlots = this.schedule.filter(s => s.day === dayFull);

      const cells: WeekCell[] = this.hourSlots.map(hour => {
        const slot = daySlots.find(s => s.time === hour);
        if (!slot) return { cls: 'ws-free', abbr: '—', title: 'Free' };

        const cls  = slot.type === 'Lab'
          ? 'ws-lab'
          : slot.type === 'Seminar'
            ? 'ws-seminar'
            : 'ws-theory';

        const abbr = slot.subject
          .split(' ')
          .map(w => w[0])
          .join('')
          .slice(0, 3);

        return { cls, abbr, title: slot.subject };
      });

      return { short: this.dayShort[di], cells };
    });
  }

  ngOnInit(): void {
    this.applyFilter();
  }

  selectSemester(idx: number): void {
    this.currentSemIndex = idx;
    this.selectedDay     = 'All';
    this.selectedSubject = 'All';
    this.selectedType    = 'All';
    this.currentView     = 'all';
    this.applyFilter();
  }

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent) {
    const t = e.target as HTMLElement;
    if (!t.closest('.custom-dd')) {
      this.dayOpen     = false;
      this.subjectOpen = false;
      this.typeOpen    = false;
    }
  }

  setView(view: ViewFilter): void {
    this.currentView = view;
    this.applyFilter();
  }

  applyFilter(): void {
    this.filteredSchedule = this.schedule.filter(d =>
      (this.selectedDay     === 'All' || d.day     === this.selectedDay)     &&
      (this.selectedSubject === 'All' || d.subject === this.selectedSubject) &&
      (this.selectedType    === 'All' || d.type    === this.selectedType)    &&
      (this.currentView     === 'all' || d.type.toLowerCase() === this.currentView)
    );
  }
}
