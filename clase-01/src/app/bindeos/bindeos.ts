import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-bindeos',
    imports: [FormsModule],
    templateUrl: './bindeos.html',
    styleUrl: './bindeos.css'
})
export class Bindeos {
    nombre: string = 'Luciano';
    contador: number = 0;

    link: string = 'https://google.com';

    estilo = 'background-color:red; height: 100px;';

    contar() {
        this.contador++;
        console.log(this.contador);
    }

    borrar() {
        this.nombre = ""
    }

}
