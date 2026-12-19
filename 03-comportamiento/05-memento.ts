export {};


class TextMemento {
  constructor(public content: string) {}
}

class TextEditor {
  private content = "";

  write(text: string): void {
    this.content += text;
  }

  save(): TextMemento {
    return new TextMemento(this.content);
  }

  restore(memento: TextMemento): void {
    this.content = memento.content;
  }

  show(): void {
    console.log(this.content);
  }
}


class History {
  private history: TextMemento[] = [];

  push(memento: TextMemento): void {
    this.history.push(memento);
  }

  pop(): TextMemento | undefined {
    return this.history.pop();
  }
}


const editor = new TextEditor();
const history = new History();

editor.write("Hola ");
history.push(editor.save());

editor.write("Mundo");
editor.show();

const lastState = history.pop();

if (lastState) {
  editor.restore(lastState);
}

editor.show();


