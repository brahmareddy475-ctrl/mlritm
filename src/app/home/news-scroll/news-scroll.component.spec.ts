import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewsScrollComponent } from './news-scroll.component';

describe('NewsScrollComponent', () => {
  let component: NewsScrollComponent;
  let fixture: ComponentFixture<NewsScrollComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewsScrollComponent]
    });
    fixture = TestBed.createComponent(NewsScrollComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
