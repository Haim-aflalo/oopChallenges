export default class MediaItem {
  constructor(title, year, genre) {
    this.title = title;
    this.year = year;
    this.genre = genre;
  }
  getSummary = function () {
    console.log('title:', this.title, 'year:', this.year, 'genre:', this.genre);
  };
}
