import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Telepulesek } from './telepulesek';

describe('Telepulesek', () => {
  let component: Telepulesek;
  let fixture: ComponentFixture<Telepulesek>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Telepulesek],
    }).compileComponents();

    fixture = TestBed.createComponent(Telepulesek);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
