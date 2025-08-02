import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-contacts',
  standalone: true, 
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,

    // Angular Material Modules
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule
  ],
  templateUrl: './contacts.component.html',
  styleUrls: ['./contacts.component.scss']
})
export class ContactsComponent implements OnInit {
  contactForm!: FormGroup;
  contacts: any[] = [];
  isLoading = false; 

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', Validators.required]
    });

    this.loadContacts();
  }

  loadContacts(): void {
    this.isLoading = true;
    this.http.get<any[]>('https://localhost:5001/api/contacts').subscribe({
      next: (data) => {
        this.contacts = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching contacts:', error);
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) return;

    this.isLoading = true;
    this.http.post('https://localhost:5001/api/contacts', this.contactForm.value).subscribe({
      next: () => {
        this.loadContacts();
        this.contactForm.reset();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error adding contact:', error);
        this.isLoading = false;
      }
    });
  }

  // Clears the contacts displayed in the UI only (frontend)
  clearContacts(): void {
    this.contacts = [];
  }

  // Clears all contacts from backend database via API call
  clearAllContactsFromBackend(): void {
    this.isLoading = true;
    this.http.delete('https://localhost:5001/api/contacts').subscribe({
      next: () => {
        this.contacts = [];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error clearing contacts:', error);
        this.isLoading = false;
      }
    });
  }
}
