import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sintro',
  standalone: true,
  imports: [],
  templateUrl: './sintro.component.html',
  styleUrl: './sintro.component.css'
})
export class SintroComponent {

    constructor(private router: Router) {}

     move(e: MouseEvent) {
    const target = e.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    target.style.setProperty('--x', `${x}px`);
    target.style.setProperty('--y', `${y}px`);
  }

  leave(e: MouseEvent) {
    const target = e.currentTarget as HTMLElement;
    target.style.setProperty('--x', `50%`);
    target.style.setProperty('--y', `50%`);
  }

  goToRegister() {
    this.router.navigate(['/student/register']);
  }

  goToStaffRegister (){
    this.router.navigate(['/staff/register']);
  }


}
