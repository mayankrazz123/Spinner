import { Component } from '@angular/core';

@Component({
  selector: 'app-wave-lines',
  templateUrl: './wave-lines.component.html',
  styleUrls: ['./wave-lines.component.scss']
})
export class WaveLinesComponent {
  showSpinner = false;

  toggleSpinner(): void {
    this.showSpinner = !this.showSpinner;
    if (this.showSpinner) {
      setTimeout(() => this.showSpinner = false, 3000);
    }
  }
}
