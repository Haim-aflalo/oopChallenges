import MediaItem from './mediaItem.js';

export default class Book extends MediaItem {
  constructor(title, year, genre, author, pageCount) {
    super(title, year, genre);
    this.author = author;
    this.pageCount = pageCount;
  }
  getSummary = function () {
    console.log(
      'Book:',
      this.title,
      'by',
      this.author,
      this.pageCount,
      'pages'
    );
  };
}
