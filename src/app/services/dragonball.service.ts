import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interfaces';

const loadFromLocalStorage = (): Character[] => {

  const characters = localStorage.getItem('characters');

  return characters ? JSON.parse(characters) : [];
}

@Injectable({providedIn: 'root'})
export class DragonballService {

   characters = signal<Character[]>(loadFromLocalStorage());


  //Los efectos deben hacer una sola tarea (Los efectos 
  // se activan cuando hay cambios en las señales)
  saveToLocalStorage = effect( () => { 
    //Grabar información en el Local Storage
    localStorage.setItem('characters', JSON.stringify(this.characters()))

  })

  addCharacter(character: Character): void {
    this.characters.update(
      (list) => [...list, character]
    );
  }

}


//mientras usemos el mismo servicio en diferentes componentes, Angular nos devolverá la misma instancia del servicio (singleton)
