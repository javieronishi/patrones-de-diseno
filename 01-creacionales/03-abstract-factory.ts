export { }

// Patron Abstract Factory

interface IButton {
  render(): void
}

interface ICheckbox {
  render(): void;
}

// Familia de Windows
class WindowsButton implements IButton {
  render(): void {
    console.log('Renderizando botón de Windows')
  }
}

class WindowsCheckbox implements ICheckbox {
  render(): void {
    console.log('Renderizando checkbox de Windows')
  }
}

// Familia de MAC
class MacButton implements IButton {
  render(): void {
    console.log('Renderizando botón de MAC')
  }
}

class MacCheckbox implements ICheckbox {
  render(): void {
    console.log('Renderizando checkbox de MAC')
  }
}

// La fábrica
interface IUIFactory {
  createButton(): IButton;
  createCheckbox(): ICheckbox;
}

// Fábricas concretas
class WindowsFactory implements IUIFactory {
  createButton(): IButton {
    return new WindowsButton();
  }

  createCheckbox(): ICheckbox {
    return new WindowsCheckbox();
  }
}

class MacFactory implements IUIFactory {
  createButton(): IButton {
    return new MacButton();
  }

  createCheckbox(): ICheckbox {
    return new MacCheckbox();
  }
}

function application(factory: IUIFactory) {
  // Al cliente no le importa si es Mac o Windows
  const button = factory.createButton();
  const checkbox = factory.createCheckbox();

  button.render()
  checkbox.render()
}

// Ejecución
console.log('--- Ejecutando en Windows ---');
application(new WindowsFactory());

console.log('--- Ejecutando en Mac ---');
application(new MacFactory());
