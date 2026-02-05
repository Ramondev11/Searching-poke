import { Component, EventEmitter, Output, Signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  @Output() onSearchPokemonEmmited = new EventEmitter<string>();
  search = new FormControl('')

  ngOnInit(): void {
    this.search.valueChanges.subscribe(value => {
      value = value?.toLowerCase().trim() || '';
      this.onSearchPokemonEmmited.emit(value);
    })
  }

  // public searchPokemon(): void {
  //   ('value search', this.search?.value);
  //   if(this.search.value === null) return;
  //   if(this.search.value.trim()){
  //     this.onSearchPokemonEmmited.emit(this.search.value.toLowerCase().trim());
  //   }
  // }
}
