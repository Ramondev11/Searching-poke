import { Component, signal } from '@angular/core';
import { SearchComponent } from "../search/search.component";
import { PokemonServiceService } from '../../services/pokemon-service.service';
import { PokemonListComponent } from "../pokemon-list/pokemon-list.component";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { firstValueFrom } from 'rxjs';
import { ModalPokemonItemComponent } from '../modal-pokemon-item/modal-pokemon-item.component';

interface PokemonDetail {
  name: string,
  url: string,
  id: number
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SearchComponent, PokemonListComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  pokemones = signal<PokemonDetail[]>([])
  pokemonesFiltered = signal<PokemonDetail[]>([])
  constructor(
    private pokeService: PokemonServiceService,
    public ngbModal: NgbModal
  ) { }

  ngOnInit(): void {
    this.fetchInitData()
  }

  public fetchInitData() {
    this.pokeService.getPokemonList().subscribe((resp: any) => {

      const results = resp.results.map((el: PokemonDetail) => ({
        name: el.name,
        url: el.url,
        id: this._getIdFromUrl(el.url)
      }))
      this.pokemones.set(results)
      this.pokemonesFiltered.set(results);
    })
  }


  private _getIdFromUrl(url: string): number {
    const segments = url.split('/')
    const id = segments[segments.length - 2]
    return Number(id)
  }

  public searchPokemon(pokemon: string): void {
    const value = pokemon.trim().toLowerCase();

    !value
      ? this.pokemonesFiltered.set(this.pokemones())
      : this.pokemonesFiltered.set(this.pokemones().filter(el => el.name.includes(value)));
  }

  public async openModal(data: PokemonDetail): Promise<void> {
    try {
      const resp = await firstValueFrom(this.pokeService.getDataPokemon(data.id))
      const modalRef = this.ngbModal.open(ModalPokemonItemComponent, {
        backdrop: 'static',
        centered: true,
        keyboard: true,
        size: 'md'
      })

      const modalRefInstance = modalRef.componentInstance as ModalPokemonItemComponent;

      modalRefInstance.data.set(resp);

    } catch (err: any) {
      console.error(err)
    }
  }
}
