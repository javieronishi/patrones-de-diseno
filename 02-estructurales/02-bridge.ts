export { }

interface Device {
  turnOn(): void;
  turnOff(): void;
}

// Implementaciones concretas
class SamsungTv implements Device {
  turnOn(): void {
    console.log('TV Samsung encendida')
  }

  turnOff(): void {
    console.log('TV Samsung apagada')
  }
}

class LGTV implements Device {
  turnOn(): void {
    console.log('TV LG encendida')
  }

  turnOff(): void {
    console.log('TV LG apagada')
  }
}

// Abstracción
class RemoteControl {
  constructor(protected device: Device) { }

  on(): void {
    this.device.turnOn()
  }

  off(): void {
    this.device.turnOff()
  }
}

// Uso del patron
const samsung = new SamsungTv();
const samsungRemote = new RemoteControl(samsung)

samsungRemote.on();
samsungRemote.off();

// LG
const lg = new LGTV();
const lgRemote = new RemoteControl(lg)

lgRemote.on();
lgRemote.off();
