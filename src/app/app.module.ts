import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';

import { AppComponent } from './app.component';
import { SpinnersComponent } from './spinners/spinners.component';
import { BoxSpinnersComponent } from './spinners/box-spinners.component';
import { CrimeSpinnersComponent } from './spinners/crime-spinners.component';
import { CrimePremiumComponent } from './spinners/crime-premium.component';
import { WaveLinesComponent } from './spinners/three-spinners/wave-lines.component';
import { OrbitPlanetsComponent } from './spinners/three-spinners/orbit-planets.component';
import { CaterpillarComponent } from './spinners/three-spinners/caterpillar.component';

@NgModule({
  declarations: [
    AppComponent,
    SpinnersComponent,
    BoxSpinnersComponent,
    CrimeSpinnersComponent,
    CrimePremiumComponent,
    WaveLinesComponent,
    OrbitPlanetsComponent,
    CaterpillarComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatProgressSpinnerModule,
    MatButtonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
