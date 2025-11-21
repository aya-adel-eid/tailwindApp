import { Injectable, OnInit } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DarkModeService {
  isDark: boolean = false;
  constructor() {
    this.SaveFinal();
  }
  SaveFinal() {
    const saved = localStorage.getItem('isDark');

    if (saved !== null) {
      this.isDark = JSON.parse(saved);
      this.btnToggle();
    }
    console.log(this.isDark);
  }
  toggleMode() {
    this.isDark = !this.isDark;
    this.btnToggle();
    localStorage.setItem('isDark', JSON.stringify(this.isDark));
  }
  btnToggle(): void {
    if (this.isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
}
