class VideoLesson {
  constructor(title, duration) {
    this.type = "Video";
    this.title = title;
    this.duration = duration;
  }

  info() {
    return `${this.type} "${this.title}" (${this.duration} menit)`;
  }
}

class QuizLesson {
  constructor(title, questions) {
    this.type = "Quiz";
    this.title = title;
    this.questions = questions;
  }

  info() {
    return `${this.type} "${this.title}" (${this.questions} soal)`;
  }
}

class LessonFactory {
  static createLesson(type, title, value) {
    const normalizedType = String(type).toLowerCase();
    if (normalizedType === "video") {
      return new VideoLesson(title, value);
    }
    if (normalizedType === "quiz") {
      return new QuizLesson(title, value);
    }
    throw new Error("Unknown lesson type!");
  }
}

class CoursePlatform {
  constructor(name) {
    this.name = name;
    this.lessons = [];
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  publish(lesson) {
    this.lessons.push(lesson);
    this.observers.forEach((observer) => observer.update(lesson, this));
  }
}

class Student {
  constructor(name) {
    this.name = name;
    this.notificationCount = 0;
  }

  update(lesson, platform) {
    this.notificationCount++;
    console.log(
      `[Student ${this.name}] Materi baru di ${platform.name}: ${lesson.info()}`
    );
  }

  summary() {
    console.log(`${this.name} menerima ${this.notificationCount} notifikasi`);
  }
}

class Lecturer {
  constructor(name) {
    this.name = name;
  }

  update(lesson, platform) {
    console.log(
      `[Lecturer ${this.name}] Materi ${lesson.type} terbit (total materi: ${platform.lessons.length})`
    );
  }
}

const platform = new CoursePlatform("Pemrograman Web");

const ani = new Student("Ani");
const budi = new Student("Budi");
const rina = new Lecturer("Dr. Rina");

platform.subscribe(ani);
platform.subscribe(budi);
platform.subscribe(rina);

platform.publish(LessonFactory.createLesson("video", "Intro JS", 12));

platform.unsubscribe(budi);

platform.publish(LessonFactory.createLesson("quiz", "Closure", 5));
platform.publish(LessonFactory.createLesson("VIDEO", "Design Pattern", 20));

ani.summary();
budi.summary();

try {
  LessonFactory.createLesson("pdf", "Slide", 10);
} catch (err) {
  console.log(`Error: ${err.message}`);
}