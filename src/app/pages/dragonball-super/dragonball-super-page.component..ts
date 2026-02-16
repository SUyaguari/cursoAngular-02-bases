import { DragonballService } from './../../services/dragonball.service';
import { Component, inject, signal } from '@angular/core';
import { DragonballCharacterList } from '../../components/dragonball/character-list/dragonball-character-list';
import { DragonballCharacterAdd } from "../../components/dragonball/dragonball-character-add/dragonball-character-add";
import { Character } from '../../interfaces/character.interfaces';


@Component({
  templateUrl: './dragonball-super-page.component.html',
  imports: [DragonballCharacterList, DragonballCharacterAdd],
})
export class DragonballSuperPageComponent {

  //Inyección del servicio tradicional
  /*
    constructor(
      public DragonballService: DragonballService
    ) { }
  */

  //Nueva forma de inyección de dependencias con 'inject'
  public dragonballService = inject(DragonballService);



}
