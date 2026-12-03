function CourseCard({ title, duration, price }) {
  return (
    <div className="course-card">
      <h2>{title}</h2>
      <p>Duration: {duration}</p>
      <p>Price: ₹{price}</p>
      <button>Enroll Now</button>
    </div>
  );
}

export default CourseCard;