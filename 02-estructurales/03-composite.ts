export { }

interface FileSystemItem {
  show(indent?: string): void
}

class File implements FileSystemItem {
  constructor(private name: string) { }

  show(indent?: string): void {
    console.log(`${indent} 📄 ${this.name}`)
  }
}

class Folder implements FileSystemItem {
  private items: FileSystemItem[] = []

  constructor(private name: string) { }

  add(item: FileSystemItem): void {
    this.items.push(item)
  }

  show(indent: string = ''): void {
    console.log(`${indent} 📁 ${this.name}`)

    for (const item of this.items) {
      item.show(`${indent}  `);
    }
  }
}

// Uso del patron
const file1 = new File("documento.pdf");
const file2 = new File("foto.png");

const folder1 = new Folder("Mis documentos");
const folder2 = new Folder("Imagenes");

folder2.add(file2);

folder1.add(file1);
folder1.add(folder2);

folder1.show();
