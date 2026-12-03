import { Component, computed, effect, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { PostService } from '../../../services/post-service/post-service';
import { Post } from '../../../models/Post';
import { ArticleService } from '../../../services/article-service/article-service';
import { Article } from '../../../models/Article';
import { rxResource } from '@angular/core/rxjs-interop';
import { NEVER } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-article-detailed',
  styleUrl: './article-detailed.css',
  templateUrl: './article-detailed.html',
})
export class ArticleDetailed {
  private router = inject(Router);
  private articleService = inject(ArticleService);

  id = input<string>();

  articleResource = rxResource({
    params: () => this.id(),
    stream: ({ params: currentId }) => {
      if (!currentId) return NEVER;
      return this.articleService.getById(Number(currentId));
    },
  });

  article = computed<Article | undefined>(() => this.articleResource.value());

  constructor() {
    effect(() => {
      const currentId = this.id();

      if (currentId && !this.articleResource.isLoading() && this.articleResource.error()) {
        console.log("The post wasn't found.");
        this.router.navigate(['/notfound']);
      }
    });
  }
}
