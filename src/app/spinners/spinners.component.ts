import { Component } from '@angular/core';
import { SpinnerConfig } from './spinner.model';

@Component({
  selector: 'app-spinners',
  templateUrl: './spinners.component.html',
  styleUrls: ['./spinners.component.scss']
})
export class SpinnersComponent {
  activeSpinner: number = 1;
  showDemoSpinner: boolean = false;

  spinners: SpinnerConfig[] = [
    {
      id: 1,
      name: 'Classic Rotating',
      description: 'Traditional spinning loader with smooth rotation',
      color: '#6366f1',
      size: '5rem',
      animation: 'rotate'
    },
    {
      id: 2,
      name: 'Pulsing Dots',
      description: 'Elegant pulsing animation with scale effect',
      color: '#ec4899',
      size: '4rem',
      animation: 'pulse'
    },
    {
      id: 3,
      name: 'Bouncing Circle',
      description: 'Playful bouncing animation for fun experiences',
      color: '#10b981',
      size: '4.5rem',
      animation: 'bounce'
    },
    {
      id: 4,
      name: 'Fade In',
      description: 'Smooth fade in and fade out animation',
      color: '#f59e0b',
      size: '5rem',
      animation: 'fade'
    },
    {
      id: 5,
      name: 'Dual Rings',
      description: 'Two concentric rings with opposite rotation',
      color: '#8b5cf6',
      size: '5.5rem',
      animation: 'dual-rotate'
    },
    {
      id: 6,
      name: 'Scale Up',
      description: 'Dynamic scaling animation for attention',
      color: '#ef4444',
      size: '4rem',
      animation: 'scale'
    },
    {
      id: 7,
      name: 'Rainbow Colors',
      description: 'Colorful rotating spinner with gradient effect',
      color: 'multi',
      size: '5rem',
      animation: 'rainbow'
    }
  ];

  selectSpinner(id: number): void {
    this.activeSpinner = id;
  }

  toggleDemoSpinner(): void {
    this.showDemoSpinner = !this.showDemoSpinner;
    
    // Auto hide after 3 seconds
    if (this.showDemoSpinner) {
      setTimeout(() => {
        this.showDemoSpinner = false;
      }, 3000);
    }
  }
}
