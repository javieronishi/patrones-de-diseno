export { }

class TreeType {
  constructor(
    public name: string,
    public color: string,
  ) { }

  draw(x: number, y: number): void {
    console.log(`🌳 Dibujando ${this.name} en (${x}, ${y}) de color: ${this.color}`)
  }
}


class TreeFactory {
  private static treeTypes: TreeType[] = [];

  static getTreeType(name: string, color: string): TreeType {
    const treeType = this.treeTypes.find(
      (treeType) => treeType.name === name && treeType.color === color
    )
    if (treeType) {
      return treeType;
    }

    const newTreeType = new TreeType(name, color);
    this.treeTypes.push(newTreeType);

    return newTreeType
  }
}

class Tree {
  constructor(
    public x: number,
    public y: number,
    public treeType: TreeType,
  ) { }

  draw(): void {
    this.treeType.draw(this.x, this.y)
  }
}

// Uso del patron

const treeType = TreeFactory.getTreeType('Pino', 'Verde');

const tree1 = new Tree(1, 2, treeType);
const tree2 = new Tree(3, 4, treeType);
const tree3 = new Tree(10, 11, treeType);

tree1.draw()
tree2.draw()
tree3.draw()
