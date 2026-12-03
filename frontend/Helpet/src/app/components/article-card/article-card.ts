import { Component, input, output } from '@angular/core';
import { MatCard, MatCardActions, MatCardAvatar, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import {MatButton} from '@angular/material/button';
import {Articles} from '../../pages/articles/articles';
import {Article} from '../../models/Article';

@Component({
  imports: [
    MatCard,
    MatCardAvatar,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    RouterLink,
    MatButton,
    MatCardActions,
    NgOptimizedImage,
  ],
  selector: 'app-article-card',
  styleUrl: './article-card.css',
  templateUrl: './article-card.html',
})
export class ArticleCard {
  id = input.required<number>();
  author = input<string>('This is a default placeholder text. You should not be seeing this.');
  title = input.required<string>();
  category = input.required<'Dogs' | 'Cats' | 'Birds' | 'Lizards' | 'Rodent'>();
  description = input<string>(
    'This is a placeholder description text for a post. You should not be seeing this.',
  );
  imageUrl = input<string | undefined>();

  article = input<Article[]>([]);
  deleteEvent = output<number>();
  editArticleEvent = output<Article>();

  editArticle(event: Event, articleToEdit: Article): void {
    this.editArticleEvent.emit(articleToEdit);
    event.stopPropagation();
  }
  removeArticle(event: Event, id: number) {
    this.deleteEvent.emit(id);
    event.stopPropagation();
  }
}
