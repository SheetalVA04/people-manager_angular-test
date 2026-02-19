import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Person } from '../../models/person.model';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-people-edit',
  templateUrl: './people-edit.component.html',
  styleUrls: ['./people-edit.component.css']
})
export class PeopleEditComponent implements OnInit {
  person: Person | null = null;
  loading = true;
  saving = false;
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
        this.person = { ...data };
        this.loading = false;
      },
      err => {
        this.error = 'Failed to load person.';
        this.loading = false;
      }
    );
  }

  onSubmit(): void {
    if (!this.person) return;
    this.saving = true;
    this.error = null;
    this.personService.updatePerson(this.person.id, this.person).subscribe(
      () => {
        this.saving = false;
        this.router.navigate(['/people']);
      },
      err => {
        this.error = 'Failed to save. Please try again.';
        this.saving = false;
      }
    );
  }

  onCancel(): void {
    this.router.navigate(['/people']);
  }
}
