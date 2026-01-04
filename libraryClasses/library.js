export default class Library {
  constructor() {
    this.itemList = [];
  }
  addItem(item) {
    this.itemList.push(item);
  }
  search(term) {
    return this.itemList.filter((i) => i.title == term);
  }
  listByGenre(genre) {
    return this.itemList.filter((item) => item.genre == genre);
  }
}
