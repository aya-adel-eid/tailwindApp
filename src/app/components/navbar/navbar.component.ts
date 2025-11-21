import { Component, HostListener, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DarkModeService } from '../service/dark-mode.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly darkModeService = inject(DarkModeService);
  toggle() {
    this.darkModeService.toggleMode();
  }
  isScroll: boolean = false;
  @HostListener('window:scroll') scroll() {
    if (scrollY === 0) {
      this.isScroll = false;
    } else {
      this.isScroll = true;
    }
  }
}
