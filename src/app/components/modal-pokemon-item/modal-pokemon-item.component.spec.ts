import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalPokemonItemComponent } from './modal-pokemon-item.component';

describe('ModalPokemonItemComponent', () => {
  let component: ModalPokemonItemComponent;
  let fixture: ComponentFixture<ModalPokemonItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalPokemonItemComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ModalPokemonItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
