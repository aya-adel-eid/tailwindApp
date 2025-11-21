import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-potfolio',
  imports: [HeaderComponent],
  templateUrl: './potfolio.component.html',
  styleUrl: './potfolio.component.css',
})
export class PotfolioComponent {
  images: string[] = [
    '/images/poert1.png',
    '/images/port2.png',
    '/images/port3.png',
    '/images/poert1.png',
    '/images/port2.png',
    '/images/port3.png',
  ];
  isShowContaine = true;
  currentImage!: string;
  openLightConta(index: number) {
    this.currentImage = this.images[index];
    this.isShowContaine = false;
  }
  closeLightCont() {
    this.isShowContaine = true;
  }
  stopClick(event: PointerEvent): void {
    event.stopPropagation();
  }
}
