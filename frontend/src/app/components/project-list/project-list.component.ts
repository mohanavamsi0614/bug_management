import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService, Project } from '../../services/api.service';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css'
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  projectForm: FormGroup;
  showForm = false;

  constructor(private apiService: ApiService, private fb: FormBuilder) {
    this.projectForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.apiService.getProjects().subscribe(data => {
      this.projects = data;
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  createProject(): void {
    if (this.projectForm.valid) {
      this.apiService.createProject(this.projectForm.value).subscribe(() => {
        this.loadProjects();
        this.projectForm.reset();
        this.showForm = false;
      });
    }
  }
}
