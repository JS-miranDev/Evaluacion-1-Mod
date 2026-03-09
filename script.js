let productos = [200, 150, 300, 500];

productos.splice(1,1)
productos.unshift(400)
let producto = productos.map(total => total + 3.5)
productos.forEach(productos => console.log(productos));
producto.forEach(producto => console.log(producto));