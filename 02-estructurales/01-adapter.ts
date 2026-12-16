export { }

interface AmericanPlug {
  connectAmericanPlug(): void
}

// clase incompatible
class EuropeanPlug {
  connectEuropeanPlug() {
    console.log('Conectando enchufe europeo')
  }
}

// Adaptador
class PlugAdapter implements AmericanPlug {
  constructor(
    private europeanPlug: EuropeanPlug
  ) { }

  connectAmericanPlug(): void {
    console.log('Adaptando enchufe ...');
    this.europeanPlug.connectEuropeanPlug()
  }
}

// Uso del patron
const europeanPlug = new EuropeanPlug();

// Adaptador
const adaptador = new PlugAdapter(europeanPlug)

adaptador.connectAmericanPlug();
