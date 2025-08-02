import { Component, signal } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ContactsComponent } from './contacts/contacts.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatToolbarModule, ContactsComponent],
  template: `
    <mat-toolbar color="primary">
      <span>{{ title() }}</span>
    </mat-toolbar>

    <div class="main-container">
      <app-contacts></app-contacts>
    </div>
  `,
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('Address Book App');
}
