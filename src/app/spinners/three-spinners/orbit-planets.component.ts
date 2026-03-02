import { Component } from '@angular/core';

@Component({
  selector: 'app-orbit-planets',
  templateUrl: './orbit-planets.component.html',
  styleUrls: ['./orbit-planets.component.scss']
})
export class OrbitPlanetsComponent {
  showSpinner = false;

  toggleSpinner(): void {
    this.showSpinner = !this.showSpinner;
    if (this.showSpinner) {
      setTimeout(() => this.showSpinner = false, 3000);
    }
  }
}
