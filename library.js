var Book = /** @class */ (function () {
    function Book(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.isBorrowed = false;
    }
    Book.prototype.borrow = function () {
        this.isBorrowed = true;
    };
    return Book;
}());
var Magazine = /** @class */ (function () {
    function Magazine(title, author, issueNumber) {
        this.title = title;
        this.author = author;
        this.issueNumber = issueNumber;
        this.isBorrowed = false;
    }
    Magazine.prototype.borrow = function () {
        this.isBorrowed = true;
    };
    return Magazine;
}());
var DVD = /** @class */ (function () {
    function DVD(title, author, duration) {
        this.title = title;
        this.author = author;
        this.duration = duration;
        this.isBorrowed = false;
    }
    DVD.prototype.borrow = function () {
        this.isBorrowed = true;
    };
    return DVD;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.items = [];
    }
    Library.prototype.addItem = function (item) {
        this.items.push(item);
    };
    Library.prototype.findItemByName = function (name) {
        return this.items.find(function (i) { return i.title === name; });
    };
    Library.prototype.listAvailable = function () {
        console.log("Доступні елементи:");
        this.items.filter(function (i) { return !i.isBorrowed; }).forEach(function (i) { return console.log("".concat(i.title, " \u2014 ").concat(i.author)); });
    };
    return Library;
}());
var lib = new Library();
var book = new Book("Війна і мир", "Толстой", 1200);
var dvd = new DVD("Інтерстеллар", "Нолан", 169);
lib.addItem(book);
lib.addItem(dvd);
book.borrow();
lib.listAvailable();
