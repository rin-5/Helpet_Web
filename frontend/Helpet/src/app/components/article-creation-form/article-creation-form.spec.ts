import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArticleCreationForm } from './article-creation-form';

describe('ArticleCreationForm', () => {
  let component: ArticleCreationForm;
  let fixture: ComponentFixture<ArticleCreationForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleCreationForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticleCreationForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
