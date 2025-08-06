let temperaturas = [17, 26, 30, 15, 12, 23, 19];
let suma = 0 ;

for (let i = 0; i < temperaturas.length; i++) {
    suma += temperaturas [i];
    
}

let sumaTemp = suma
let promedio = suma / temperaturas.length;

console.log ("El promedio es" + " "+ promedio);





frutas = ['banana', 'manzana', 'pera', 'durazno', 'naranja', 'uva'];

for (let i = 0; i < frutas.length; i++) {
    if( frutas [i] === "durazno"){
        alert ("La fruta se encuentra en el listado en la posición" + " "+ i);
    }
    
}




let precios = [100, 250, 80, 300, 150];
let nuevosPrecios = [];

for (let i = 0; i < precios.length; i++) {
    nuevosPrecios.push(precios[i]*1.21)
}
console.log ("Con el IVA los precios son"+ " "+ nuevosPrecios );




let i = 0
while ( i < 20){
   i=  i  + 2;
       console.log (i)
   

}




