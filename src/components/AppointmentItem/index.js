import './index.css'

const AppointmentItem = props => {
  const {appointmentsDetails, onToggleStarred} = props
  const {id, title, date, isStarred} = appointmentsDetails

  const onToggleStar = () => {
    onToggleStarred(id)
  }

  const starImgUrl = isStarred
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const starAltText = isStarred ? 'filled star' : 'star'

  return (
    <li className="appointment-item">
      <div className="title-star-container">
        <p className="appointment-title">{title}</p>
        <button
          type="button"
          className="star-button"
          onClick={onToggleStar}
          data-testid="star"
        >
          <img src={starImgUrl} alt={starAltText} className="star-icon" />
        </button>
      </div>
      <p className="appointment-date">Date: {date}</p>
    </li>
  )
}

export default AppointmentItem
