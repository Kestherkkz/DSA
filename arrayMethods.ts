export class ArrayMethods<T> {
  public data: T[];
  private length: number;
  private index : number

  constructor( elements : T[]) {
    this.data = elements;
    this.length = elements.length;
    this.index = this.length - 1;
  }
  push(item: T): void {
    this.data[this.length] = item;
    this.index ++
    this.length ++
  }
}