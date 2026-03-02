import { Component } from '@angular/core';

@Component({
  selector: 'app-box-spinners',
  templateUrl: './box-spinners.component.html',
  styleUrls: ['./box-spinners.component.scss']
})
export class BoxSpinnersComponent {
  activeSpinner: number = 1;
  showFullScreen: boolean = false;

  spinners = [
    { id: 1, name: 'Pulse Grid', type: 'grid', description: 'Modern pulse grid loader' },
    { id: 2, name: 'Bouncing Dots', type: 'dots', description: 'Bouncing dots animation' },
    { id: 3, name: 'Folding Cube', type: 'cube', description: '3D folding cube effect' },
    { id: 4, name: 'DNA Helix', type: 'helix', description: 'DNA strand animation' },
    { id: 5, name: 'Circle Stack', type: 'stack', description: 'Stacked circles loader' },
    { id: 6, name: 'Wave Lines', type: 'wave', description: 'Waveform bars loader' },
    { id: 7, name: 'Orbit Planets', type: 'orbit', description: 'Planetary orbit system' },
    { id: 8, name: 'Heartbeat', type: 'heart', description: 'Heartbeat pulse effect' },
    { id: 9, name: 'Infinity Loop', type: 'infinity', description: 'Endless rotating loop' },
    { id: 10, name: 'Clock Tick', type: 'clock', description: 'Clock ticking animation' },
    { id: 11, name: 'Caterpillar', type: 'caterpillar', description: 'Crawling caterpillar dots' },
    { id: 12, name: 'Snake Progress', type: 'snake', description: 'Snake-like progress trail' }
  ];

  selectSpinner(id: number): void {
    this.activeSpinner = id;
  }

  toggleFullScreen(): void {
    this.showFullScreen = !this.showFullScreen;
    if (this.showFullScreen) {
      setTimeout(() => {
        this.showFullScreen = false;
      }, 3000);
    }
  }
}
