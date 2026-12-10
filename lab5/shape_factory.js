class ShapeFactory {
  static #prototypes = new Map();
  static Register(prototype) {
    ShapeFactory.#prototypes.set(prototype.Name(), prototype);
  }
  static Create(name) {
    const p = ShapeFactory.#prototypes.get(name);
    return p ? p.Clone() : null;
  }
}
