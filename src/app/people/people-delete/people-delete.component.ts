import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Person } from '../../models/person.model';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-people-delete',
  templateUrl: './people-delete.component.html',
  styleUrls: ['./people-delete.component.css']
})
export class PeopleDeleteComponent implements OnInit {
  person: Person | null = null;
  loading = true;
  deleting = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private personService: PersonService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loadPerson(id);
  }

  loadPerson(id: number): void {
    this.loading = true;
    this.error = null;
    this.personService.getPerson(id).subscribe(
      data => {
        this.person = data;
        this.loading = false;
      },
      err => {
        this.error = 'Failed to load person.';
        this.loading = false;
      }
    );
  }

  onConfirmDelete(): void {
    if (!this.person) return;
    this.deleting = true;
    this.error = null;
    this.personService.deletePerson(this.person.id).subscribe(
      () => {
        this.deleting = false;
        this.router.navigate(['/people']);
      },
      err => {
        this.error = 'Failed to delete. Please try again.';
        this.deleting = false;
      }
    );
  }

  onCancel(): void {
    this.router.navigate(['/people']);
  }
}
