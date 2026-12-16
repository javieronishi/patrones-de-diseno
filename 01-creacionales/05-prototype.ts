export { }

interface Prototype {
  clone(): Prototype
}

// Crear la clase Zombie
class Zombie implements Prototype {
  constructor(
    public type: string,
    public health: number,
  ) { }

  clone(): Zombie {
    return new Zombie(this.type, this.health)
  }
}

// Zombie original
const originalZombie= new Zombie("Zombie Básico", 100)

// Clonar zombie
const zombieCopy = originalZombie.clone()
zombieCopy.health = 50;

// Resultado de la copia
console.log(`Zombie Original: ${originalZombie.health}`)
console.log(`Zombie Copia: ${zombieCopy.health}`)
