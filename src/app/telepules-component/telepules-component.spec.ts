import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TelepulesekComponent } from './telepules-component';

describe('TelepulesekComponent', () => {
  let component: TelepulesekComponent;
  let fixture: ComponentFixture<TelepulesekComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelepulesekComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TelepulesekComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
