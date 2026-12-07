import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TelepulesComponent } from './telepules-component';

describe('TelepulesComponent', () => {
  let component: TelepulesComponent;
  let fixture: ComponentFixture<TelepulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelepulesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TelepulesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
