import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = ({projectDetails}) => {
  const {projectTitle, description, duration, projectUrl, imageUrl} =
    projectDetails

  return (
    <div className="project-card">
      <img src={imageUrl} alt="project" className="project-image" />
      <div className="duration">
        <h3 className="project-title">{projectTitle}</h3>
        <div>
          <AiFillCalendar className="icon" /> <p>{duration}</p>
        </div>
      </div>

      <p className="project-description">{description}</p>
      <div className="project-footer">
        <a
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="visit-link"
        >
          Visit
        </a>
      </div>
    </div>
  )
}

export default ProjectTimelineCard
