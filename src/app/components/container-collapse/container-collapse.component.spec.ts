import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContainerCollapseComponent } from './container-collapse.component';

describe('ContainerCollapseComponent', () => {
  let component: ContainerCollapseComponent;
  let fixture: ComponentFixture<ContainerCollapseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContainerCollapseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContainerCollapseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
