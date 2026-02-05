import { Component, input, Input, signal } from '@angular/core';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.css'
})
export class PokemonListComponent {
  pokemon = input<any>()
  pokemonImage = signal<string>('')

  ngOnInit(): void {
    const baseUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${this.pokemon().id}.png`
    this.pokemonImage.set(baseUrl)
  }
}
