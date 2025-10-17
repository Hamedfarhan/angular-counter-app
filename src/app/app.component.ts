import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Angular14 Counter App';
  counter = 0;
  history: string[] = [];

  // For simple animation class toggle
  bumped = false;

  // Add history entry at top
  private pushHistory(action: string): void {
    const entry = `${this.history.length + 1}. [${action}] Counter is now ${this.counter}`;
    this.history = [entry, ...this.history];
  }

  increment(): void {
    this.counter += 1;
    this.pushHistory('+1');
    this.triggerBump();
  }

  decrement(): void {
    this.counter -= 1;
    this.pushHistory('-1');
    this.triggerBump();
  }

  reset(): void {
    this.counter = 0;
    this.pushHistory('Reset');
    this.triggerBump();
  }

  clearHistory(): void {
    this.history = [];
  }

  private triggerBump(): void {
    this.bumped = true;
    setTimeout(() => {
      this.bumped = false;
    }, 220);
  }
}
