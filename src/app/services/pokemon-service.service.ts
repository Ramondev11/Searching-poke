import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonServiceService {
  private baseUrl = 'https://pokeapi.co/api/v2'

  constructor(private http: HttpClient) { }

  getPokemonList(limit: number = 20, offset: number = 0): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`)
    // .pipe(
    //   switchMap(resp =>
    //     Promise.all(resp.results.map((pokemon: any) => this.http.get(pokemon.url).toPromise()))
    //   ),
    //   map(resp => resp)
    // )
  }

  getDataPokemon(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/pokemon/${id}/`)
  }



  // getNamePokemon(name: string){
  //   return this.http.get(`${this.baseUrl}/pokemon/${name}`)
  // }
}
