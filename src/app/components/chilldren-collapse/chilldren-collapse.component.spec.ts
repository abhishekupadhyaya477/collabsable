import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChilldrenCollapseComponent } from './chilldren-collapse.component';

describe('ChilldrenCollapseComponent', () => {
  let component: ChilldrenCollapseComponent;
  let fixture: ComponentFixture<ChilldrenCollapseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChilldrenCollapseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChilldrenCollapseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
