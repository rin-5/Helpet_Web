import { Component, inject, signal } from '@angular/core';
import { ArticleService } from '../../services/article-service/article-service';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef } from '@angular/material/dialog';
import { Article } from '../../models/Article';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { merge } from 'rxjs';
import { MatError, MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [
    ReactiveFormsModule,
    MatDialogContent,
    MatFormField,
    MatLabel,
    MatError,
    MatInput,
    MatDialogActions,
    MatButton,
    MatDialogClose,
  ],
  selector: 'app-article-creation-form',
  styleUrl: './article-creation-form.css',
  templateUrl: './article-creation-form.html',
})
export class ArticleCreationForm {
  authorErrorMessage = signal('');
  titleErrorMessage = signal('');
  categoryErrorMessage = signal('');
  textErrorMessage = signal('');

  private service = inject(ArticleService);
  private dialogRef = inject(MatDialogRef<ArticleCreationForm>);

  public data: Article | null = inject(MAT_DIALOG_DATA);

  constructor() {
    if (this.data) {
      this.articleForm.setValue({
        author: this.data.author,
        title: this.data.title,
        category: this.data.category,
        text: this.data.text,
        imageUrl: this.data.imageUrl ?? '',
      });
    }

    merge(this.articleForm.statusChanges, this.articleForm.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.updateErrorMessage());
  }

  articleForm = new FormGroup({
    author: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    title: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    category: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern('/^(Dogs | Cats | Birds | Lizards | Rodent)$/'),
      ],
    }),
    text: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    imageUrl: new FormControl('', { nonNullable: false }),
  });

  isEditingEnabled(): boolean {
    return !!this.data;
  }

  shouldShowError(controlName: keyof typeof this.articleForm.controls): boolean {
    const control = this.articleForm.controls[controlName];
    return control.invalid && (control.dirty || control.pristine || control.touched);
  }

  updateErrorMessage(): void {
    if (this.articleForm.controls.author.hasError('required')) {
      this.authorErrorMessage.set(
        'Please, enter a name for the author. (In a real context, your Forum username would be used)',
      );
    } else {
      this.authorErrorMessage.set('');
    }

    if (this.articleForm.controls.title.hasError('required')) {
      this.titleErrorMessage.set('Please, enter a title.');
    } else {
      this.titleErrorMessage.set('');
    }

    if (this.articleForm.controls.category.hasError('required')) {
      this.categoryErrorMessage.set('Please, enter a category.');
    } else {
      this.categoryErrorMessage.set('');
    }

    if (this.articleForm.controls.category.hasError('pattern')) {
      this.categoryErrorMessage.set(
        'Right now, the categories can only be: Dogs, Cats, Birds, Lizards or Rodent.',
      );
    } else {
      this.categoryErrorMessage.set('');
    }

    if (this.articleForm.controls.text.hasError('required')) {
      this.textErrorMessage.set("The article's text cannot be empty.");
    } else {
      this.textErrorMessage.set('');
    }
  }

  onSubmit(): void {
    if (this.articleForm.valid) {
      const formData = this.articleForm.value as Omit<Article, 'id'>;

      if (this.isEditingEnabled() && this.data) {
        this.service.edit(formData, this.data.id).subscribe({
          next: (updateData) => this.dialogRef.close(updateData),
          error: (err) => console.error('An error has occurred while updating the aircraft: ', err),
        });
      } else {
        this.service.create(formData).subscribe({
          next: (newData) => this.dialogRef.close(newData),
          error: (err) => console.error('An error has occurred while saving the aircraft: ', err),
        });
      }
    }
  }
}
