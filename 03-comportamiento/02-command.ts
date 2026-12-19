export { }

// PATRON COMMAND
//
class Light {
  turnOn(): void {
    console.log("Luz encendida")
  }
  turnOff(): void {
    console.log("Luz apagada")
  }
}

// COMMAND
interface Command {
  execute(): void
}

class TurnOnCommand implements Command {
  constructor(private light: Light) { }

  execute(): void {
    this.light.turnOn()
  }
}

class TurnOffCommand implements Command {
  constructor(private light: Light) { }

  execute(): void {
    this.light.turnOff()
  }
}

// Invoker
class RemoteControl {
  submit(command: Command): void {
    command.execute()
  }
}

//
const light = new Light();
const turnOn = new TurnOnCommand(light);
const turnOff = new TurnOffCommand(light);
const remote = new RemoteControl();

remote.submit(turnOn);
remote.submit(turnOff);
