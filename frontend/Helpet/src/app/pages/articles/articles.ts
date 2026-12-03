import { Component, computed, inject, signal } from '@angular/core';
import { ArticleCard } from '../../components/article-card/article-card';
import { RouterLink } from '@angular/router';
import { ArticleService } from '../../services/article-service/article-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';
import { Article } from '../../models/Article';
import { ArticleCreationForm } from '../../components/article-creation-form/article-creation-form';
import {
  ConfirmationDialog,
  ConfirmationDialogData,
} from '../../components/confirmation-dialog/confirmation-dialog';
import { firstValueFrom } from 'rxjs';


@Component({
  imports: [ArticleCard, MatLabel, MatFormField, MatButton, MatInput, MatPaginator],
  selector: 'app-articles',
  styleUrl: './articles.css',
  templateUrl: './articles.html',
})
export class Articles {
  public filterValue = signal<string>('');
  public pageIndex = signal<number>(0);
  public pageSize = signal<number>(20);

  articleResource = rxResource({
    params: () => ({
      filterParams: this.filterValue(),
      page: this.pageIndex(),
      size: this.pageSize(),
    }),
    stream: ({ params }) =>
      this.articleService.loadArticlePage(params.filterParams, params.page, params.size),
  });

  public paginatedArticleList = computed(() => {
    return this.articleResource.value()?.list ?? [];
  });

  totalElements = computed(() => {
    return this.articleResource.value()?.total ?? 0;
  });

  private articleService = inject(ArticleService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit() {
    this.articleResource.reload();
  }

  setFilter(filter: string) {
    this.pageIndex.set(0);
    this.filterValue.set(filter);
    this.articleResource.reload();
  }
  resetFilters(): void {
    this.filterValue.set('');
    this.articleResource.reload();
  }

  onPageChange = (event: PageEvent): void => {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  };

  openSnackBar(message:string):void {
    let config = new MatSnackBarConfig();
    config.duration = 6000;
    this.snackBar.open(message,"",config);
  }

  openCreationDialog(){
    const dialogRef = this.dialog.open(ArticleCreationForm, { data: null});

    dialogRef.afterClosed().subscribe((newArticle:Article | undefined) => {
      if (newArticle) {
        this.articleResource.reload();
        this.openSnackBar("Article created successfully.");
      }
    });
  }

  openEditingDialog(articleToEdit: Article){
    const dialogRef = this.dialog.open(ArticleCreationForm, { data: articleToEdit });

    dialogRef.afterClosed().subscribe((updatedAircraft:Article | undefined) => {
      if (updatedAircraft) {
        this.articleResource.reload();
        this.openSnackBar("Aircraft edited successfully.");
      }
    });
  }

  async onArticleDeleted(id: number){
    const dialogData: ConfirmationDialogData = {
      title: "Are you sure?",
      message: "This action cannot be undone. Please confirm that you wish to delete this article."
    }
    const dialogRef = this.dialog.open(ConfirmationDialog, {data: dialogData});
    const confirmed = await firstValueFrom(dialogRef.afterClosed());

    if (!confirmed) {return;} else {
      this.articleService.delete(`${id}`).subscribe({
        next: () => {
          this.articleResource.reload();
          this.openSnackBar("Article deleted successfully.");
        },
        error: err => {
          console.error("Error while deleting an article: ", err);
          this.openSnackBar("Oops, something has gone wrong. The article couldn't be deleted.");}
      });
    }
  }
}
