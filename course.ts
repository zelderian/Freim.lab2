//будь обєкт який його реалізує має містити 
interface Course {
  title: string;
  duration: number;
  students: string[];
}
//гарант що має всі власт інтерфейсу
class OnlineCourse implements Course {
  constructor(public title: string, public duration: number, public students: string[] = []) {}
//дод студ до кур 
  registerStudent(student: string): void {
    if (!this.isStudentRegistered(student)) {//якш ні дод його в мас
      this.students.push(student);
    }
  }
//пер чи студ є в мас
  isStudentRegistered(student: string): boolean {
    return this.students.includes(student);
  }
}
//масив курсів, доступний тільки всередині класу CourseManager. 
class CourseManager {
  private courses: Course[] = [];
//Додає курс у масив courses.course: Course будь-який обєкт який реалізує інтерфейс Course.
  addCourse(course: Course): void {
    this.courses.push(course);
  }
//філт повертає новий масив, який не містить курсів з title = courseName.
  removeCourse(courseName: string): void {
    this.courses = this.courses.filter(c => c.title !== courseName);
  }
//пошук курсу за наза , якш так немає поверт перш елем 
  findCourse(courseName: string): Course | undefined {
    return this.courses.find(c => c.title === courseName);
  }
//Перебирає всі курси forEach. 
  listCourses(): void {
    this.courses.forEach(c => {
      console.log(`${c.title} (${c.duration} год) → студенти: ${c.students.join(", ") || "немає"}`);
    });
  }
}
//ст ту обдж
const jsCourse = new OnlineCourse("TypeScript", 40);
const pythonCourse = new OnlineCourse("Python", 30);

jsCourse.registerStudent("Анна");
pythonCourse.registerStudent("Олег");
//ст мендж курс , дод студ у мас
const manager = new CourseManager();
manager.addCourse(jsCourse);
manager.addCourse(pythonCourse);
manager.listCourses();//виклик 