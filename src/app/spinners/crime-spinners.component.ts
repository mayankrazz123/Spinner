import { Component } from '@angular/core';

@Component({
  selector: 'app-crime-spinners',
  templateUrl: './crime-spinners.component.html',
  styleUrls: ['./crime-spinners.component.scss']
})
export class CrimeSpinnersComponent {
  activeSpinner: number = 1;
  showFullScreen: boolean = false;

  spinners = [
    { id: 1, name: 'Fingerprint', icon: '🖐️', description: 'Scanning fingerprint' },
    { id: 2, name: 'Search Radar', icon: '📡', description: 'Radar detection' },
    { id: 3, name: 'Evidence Box', icon: '📦', description: 'Collecting evidence' },
    { id: 4, name: 'Police Siren', icon: '🚨', description: 'Siren alert' },
    { id: 5, name: 'Magnifying Glass', icon: '🔍', description: 'Investigating' },
    { id: 6, name: 'Justice Scale', icon: '⚖️', description: 'Weighing evidence' },
    { id: 7, name: 'File Search', icon: '📁', description: 'Searching files' },
    { id: 8, name: 'DNA Test', icon: '🧬', description: 'DNA analysis' },
    { id: 9, name: 'CCTV Camera', icon: '📹', description: 'Surveillance' },
    { id: 10, name: 'Timeline', icon: '📅', description: 'Timeline analysis' },
    { id: 11, name: 'Interrogation', icon: '💬', description: 'Interrogation' },
    { id: 12, name: 'Crime Scene', icon: '🚧', description: 'Crime scene' }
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
