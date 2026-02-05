import { Component, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-modal-pokemon-item',
  standalone: true,
  imports: [],
  templateUrl: './modal-pokemon-item.component.html',
  styleUrl: './modal-pokemon-item.component.css'
})
export class ModalPokemonItemComponent {

  public activeModal = inject(NgbActiveModal)

  data = signal<any>('')

  ngOnInit(): void {
    (this.data())
  }

  public closeModal(): void {
    this.activeModal.close()
  }
}
