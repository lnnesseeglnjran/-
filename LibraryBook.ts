import { Book } from './Book';
import { Borrowable } from './Borrowable';

export class LibraryBook implements Borrowable {
  constructor(public info: Book) {}

  borrow(reader: string): void {
    const { title } = this.info;
    console.log(`Пользователь ${reader} взял книгу «${title}»`);
  }
}
