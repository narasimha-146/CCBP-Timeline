import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'
import './index.css'

const TimelineView = ({timelineItemsList}) => {
  const chronoItems = timelineItemsList.map(item => ({
    title: item.title,
  }))

  const renderCard = item => {
    if (item.categoryId === 'COURSE') {
      return <CourseTimelineCard courseDetails={item} />
    }
    return <ProjectTimelineCard projectDetails={item} />
  }

  return (
    <div className="timeline-container">
      <h1 className="main-heading">MY JOURNEY OF CCBP 4.0</h1>
      <Chrono
        items={chronoItems}
        mode="VERTICAL_ALTERNATING"
        cardHeight={200}
        allowDynamicUpdate
        disableClickOnCircle
        theme={{
          primary: '#0967d2',
          secondary: '#ffffff',
          cardBgColor: '#ffffff',
          cardForeColor: '#171f46',
          titleColor: '#171f46',
        }}
        cardPositionHorizontal="BOTTOM"
        itemWidth={300}
        useReadMore={false}
        cardDetailedTextHeight={200}
      >
        {timelineItemsList.map(item => (
          <div key={item.id}>{renderCard(item)}</div>
        ))}
      </Chrono>
    </div>
  )
}

export default TimelineView
