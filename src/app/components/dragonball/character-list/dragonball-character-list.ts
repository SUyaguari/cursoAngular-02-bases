import { Component, input } from '@angular/core';
import type { Character } from '../../../interfaces/character.interfaces';

@Component({
  selector: 'dragonball-character-list',
  imports: [],
  templateUrl: './dragonball-character-list.html',
})
export class DragonballCharacterList {

  characters = input.required<Character[]>();

  pageTitle = input.required<string>();

}
