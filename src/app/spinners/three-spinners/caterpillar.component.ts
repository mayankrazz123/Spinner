import { Component } from '@angular/core';

@Component({
  selector: 'app-caterpillar',
  templateUrl: './caterpillar.component.html',
  styleUrls: ['./caterpillar.component.scss']
})
export class CaterpillarComponent {
  showSpinner = false;

  toggleSpinner(): void {
    this.showSpinner = !this.showSpinner;
    if (this.showSpinner) {
      setTimeout(() => this.showSpinner = false, 3000);
    }
  }
}
