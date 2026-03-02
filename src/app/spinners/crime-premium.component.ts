import { Component } from '@angular/core';

@Component({
  selector: 'app-crime-premium',
  templateUrl: './crime-premium.component.html',
  styleUrls: ['./crime-premium.component.scss']
})
export class CrimePremiumComponent {
  activeSpinner: number = 1;
  showFullScreen: boolean = false;

  spinners = [
    { id: 1, name: 'Fingerprint Scan', desc: 'Biometric verification' },
    { id: 2, name: 'Evidence Scanner', desc: 'Scanning DNA evidence' },
    { id: 3, name: 'Case File Loader', desc: 'Retrieving case files' },
    { id: 4, name: 'Suspect Search', desc: 'Database search' },
    { id: 5, name: 'Investigation', desc: 'Deep investigation' },
    { id: 6, name: 'Arrest Warrant', desc: 'Processing warrant' },
    { id: 7, name: 'Court Trial', desc: 'Trial in progress' },
    { id: 8, name: 'Crime Lab', desc: 'Lab analysis' },
    { id: 9, name: 'Surveillance', desc: 'Live monitoring' },
    { id: 10, name: 'Interrogation', desc: 'Subject questioning' },
    { id: 11, name: 'Evidence Chain', desc: 'Chain of custody' },
    { id: 12, name: 'Justice Delivery', desc: 'Final verdict' }
  ];

  selectSpinner(id: number): void {
    this.activeSpinner = id;
  }

  toggleFullScreen(): void {
    this.showFullScreen = !this.showFullScreen;
    if (this.showFullScreen) {
      setTimeout(() => {
        this.showFullScreen = false;
      }, 3500);
    }
  }
}
