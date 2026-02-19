import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Person } from '../../models/person.model';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-people-list',
  templateUrl: './people-list.component.html',
  styleUrls: ['./people-list.component.css']
})
export class PeopleListComponent implements OnInit {
  people: Person[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private personService: PersonService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPeople();
  }

  loadPeople(): void {
    this.loading = true;
    this.error = null;
    this.personService.getAllPeople().subscribe(
      data => {
        this.people = data;
        this.loading = false;
      },
      err => {
        this.error = 'Failed to load people. Please try again.';
        this.loading = false;
      }
    );
  }

  onEdit(id: number): void {
    this.router.navigate(['/people/edit', id]);
  }

  onDelete(id: number): void {
    this.router.navigate(['/people/delete', id]);
  }
}
