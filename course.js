var OnlineCourse = /** @class */ (function () {
    function OnlineCourse(title, duration, students) {
        if (students === void 0) { students = []; }
        this.title = title;
        this.duration = duration;
        this.students = students;
    }
    OnlineCourse.prototype.registerStudent = function (student) {
        if (!this.isStudentRegistered(student)) {
            this.students.push(student);
        }
    };
    OnlineCourse.prototype.isStudentRegistered = function (student) {
        return this.students.includes(student);
    };
    return OnlineCourse;
}());
var CourseManager = /** @class */ (function () {
    function CourseManager() {
        this.courses = [];
    }
    CourseManager.prototype.addCourse = function (course) {
        this.courses.push(course);
    };
    CourseManager.prototype.removeCourse = function (courseName) {
        this.courses = this.courses.filter(function (c) { return c.title !== courseName; });
    };
    CourseManager.prototype.findCourse = function (courseName) {
        return this.courses.find(function (c) { return c.title === courseName; });
    };
    CourseManager.prototype.listCourses = function () {
        this.courses.forEach(function (c) {
            console.log("".concat(c.title, " (").concat(c.duration, " \u0433\u043E\u0434) \u2192 \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u0438: ").concat(c.students.join(", ") || "немає"));
        });
    };
    return CourseManager;
}());
var jsCourse = new OnlineCourse("TypeScript", 40);
var pythonCourse = new OnlineCourse("Python", 30);
jsCourse.registerStudent("Анна");
pythonCourse.registerStudent("Олег");
var manager = new CourseManager();
manager.addCourse(jsCourse);
manager.addCourse(pythonCourse);
manager.listCourses();
