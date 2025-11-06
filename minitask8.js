const movie = {
  id: 1,
  title: "Jurrassic Park",
  image: "trex.jpg",
  genre: ["Science Fiction", " Adventure", " Action"],
  cast: [
    {
      name: "Steven Spielberg",
      role: "Director",
    },
    {
      name: "Sam Neill",
      role: "Actor",
    },
    {
      name: "Jeff Goldblum",
      role: "Actor",
    },
  ],

  getInfo() {
    return `
Title : ${this.title}
Image : ${this.image}
Genre : ${this.genre}
    `;
  },

  getCast() {
    let result = "";
    const castCount = this.cast.length;
    for (let a = 0; a < castCount; a++) {
      result += `
Actor : ${this.cast[a]["name"]}
Role  : ${this.cast[a]["role"]}
       `;
    }

    return "Cast " + result;
  },

  changeTitle(title) {
    this.title = title;
  },

  changeImage(image) {
    this.image = image;
  },
};

const movieInfo = movie.getInfo();
console.log(movieInfo);

const castInfo = movie.getCast();
console.log(castInfo);

movie.changeTitle("Jurrassic World");
console.log(`Title : ${movie.title}`);

movie.changeImage("paleosaurus.png");
console.log(`Image : ${movie.image}`);
