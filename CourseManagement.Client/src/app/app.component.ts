import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BehaviorSubject, Observable, catchError, finalize, of, switchMap } from 'rxjs';
import { Course } from './models/course';
import { CourseService } from './services/course.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly courseForm = this.fb.nonNullable.group({
    title: ['', [Validators.required]],
    instructor: ['', [Validators.required]],
    duration: ['', [Validators.required]]
  });

  readonly refreshCourses$ = new BehaviorSubject<void>(undefined);
  readonly courses$: Observable<Course[]> = this.refreshCourses$.pipe(
    switchMap(() =>
      this.courseService.getCourses().pipe(
        catchError(() => {
          this.errorMessage = 'Failed to load courses. Make sure the API is running.';
          return of([]);
        })
      )
    )
  );

  isSubmitting = false;
  deletingCourseId: number | null = null;
  errorMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly courseService: CourseService
  ) {}

  addCourse(): void {
    if (this.courseForm.invalid || this.isSubmitting) {
      this.courseForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.courseService
      .addCourse(this.courseForm.getRawValue())
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: () => {
          this.courseForm.reset({ title: '', instructor: '', duration: '' });
          this.refreshCourses$.next();
        },
        error: () => {
          this.errorMessage = 'Failed to add course.';
        }
      });
  }

  deleteCourse(id: number): void {
    this.deletingCourseId = id;
    this.errorMessage = '';

    this.courseService
      .deleteCourse(id)
      .pipe(finalize(() => (this.deletingCourseId = null)))
      .subscribe({
        next: () => this.refreshCourses$.next(),
        error: () => {
          this.errorMessage = 'Failed to delete course.';
        }
      });
  }
}
