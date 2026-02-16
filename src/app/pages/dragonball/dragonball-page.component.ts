import { Component, signal } from "@angular/core";
import { Character } from "../../interfaces/character.interfaces";


@Component({
  selector: "app-dragonball-page",
  templateUrl: "./dragonball-page.component.html",
})
export class DragonballPageComponent {

  //Señales para el ingreso de nuevos personajes
  name = signal<string>("");
  power = signal<number>(0);

  characters = signal<Character[]>([
    {
      id: 1,
      name: "Goku",
      power: 15000,
    },
    {
      id: 2,
      name: "Vegeta",
      power: 13000,
    },
    {
      id: 3,
      name: "Freezer",
      power: 10000,
    },
    {
      id: 4,
      name: "Videl",
      power: 1200,
    },
    {
      id: 5,
      name: "Ten Ten",
      power: 1100,
    },
    {
      id: 6,
      name: "Piccolo",
      power: 9000,
    },
    {
      id: 7,
      name: "Krillin",
      power: 7000,
    },
    {
      id: 8,
      name: "Yamcha",
      power: 6000,
    }
  ]);

  addCharacter(): void {

    if(!this.name() || this.power() <= 0 || !this.power()){
      return
    }

    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power(),
    };

    //Opción 1: usando metodo push (No es recomendable usar de esa manera)
    //this.characters().push( newCharacter );

    //Opción 2: Usando el metodo update (Recomendable)
    this.characters.update(
      (list) => [...list, newCharacter]
    )

    this.resetFields();

  }

  resetFields(){
    this.name.set("");
    this.power.set(0);
  }

}
