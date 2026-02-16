import { Component, output, signal } from '@angular/core';
import { Character } from '../../../interfaces/character.interfaces';

@Component({
  selector: 'dragonball-character-add',
  imports: [],
  templateUrl: './dragonball-character-add.html',
})
export class DragonballCharacterAdd {
  name = signal('');
  power = signal(0);

  newCharacter = output<Character>(); //Variable para enviar valores de regreso a un componente padre

  addCharacter() {
    if (!this.name() || this.power() <= 0 || !this.power()) {
      return
    }

    const newCharacter: Character = {
      id: Math.floor(Math.random() * 10000),
      name: this.name(),
      power: this.power(),
    };

    this.newCharacter.emit(newCharacter); //enviando el nuevo personaje al componente padre

    this.resetFields();

  }

  resetFields() {
    this.name.set("");
    this.power.set(0);
  }

}
