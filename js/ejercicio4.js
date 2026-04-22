//Ejercicio 4

function mayordeTres(num1,num2,num3) {
  if (num1>=num2) {
    if(num1>=num3) {
      console.log("El primer número es el mayor")
    }
    else {
      console.log("El tercer número es el mayor")
    }
  }

  else {
    if(num2>=num3) {
      console.log("El segundo número es el mayor")
    }
    else {
      console.log("El tercer número es el mayor")
    }
  }
  
}

mayordeTres(20,3,7)