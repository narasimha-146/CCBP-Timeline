import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = ({courseDetails}) => {
  const {courseTitle, description, duration, tagsList} = courseDetails

  return (
    <div className="course-card">
      <div className="heading-duration">
        <h3 className="course-title">{courseTitle}</h3>
        <div>
          <AiFillClockCircle className="icon" /> <p>{duration}</p>
        </div>
      </div>
      <p className="course-description">{description}</p>
      <div className="course-footer">
        <ul className="tags-list">
          {tagsList.map(tag => (
            <p key={tag.id} className="tag">
              {tag.name}
            </p>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default CourseTimelineCard
