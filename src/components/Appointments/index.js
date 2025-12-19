import {v4 as uuidv4} from 'uuid'

import {Component} from 'react'
import AppointmentItem from '../AppointmentItem'

import './index.css'

class Appointments extends Component {
  state = {title: '', date: '', appointmentsList: [], isStarred: false}

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeDate = event => {
    this.setState({date: event.target.value})
  }

  onAddAppointment = event => {
    event.preventDefault()
    const {title, date} = this.state
    const newAppointment = {
      id: uuidv4(),
      title,
      date,
      isStarred: false,
    }
    this.setState(prevState => ({
      appointmentsList: [...prevState.appointmentsList, newAppointment],
      title: '',
      date: '',
    }))
  }

  onToggleStarred = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(eachAppointment => {
        if (eachAppointment.id === id) {
          return {...eachAppointment, isStarred: !eachAppointment.isStarred}
        }
        return eachAppointment
      }),
    }))
  }

  onToggleStarredList = () => {
    this.setState(prevState => ({isStarred: !prevState.isStarred}))
  }

  render() {
    const {title, date, appointmentsList, isStarred} = this.state
    const filteredList = isStarred
      ? appointmentsList.filter(
          eachAppointment => eachAppointment.isStarred === true,
        )
      : appointmentsList
    return (
      <div>
        <div>
          <div>
            <h1>Add Appointment</h1>
            <form onSubmit={this.onAddAppointment}>
              <label htmlFor="title">TITLE</label>
              <input
                type="text"
                placeholder="Title"
                value={title}
                id="title"
                onChange={this.onChangeTitle}
              />
              <label htmlFor="date">DATE</label>
              <input
                type="date"
                placeholder="Date"
                value={date}
                id="date"
                onChange={this.onChangeDate}
              />
              <button type="submit">Add</button>
            </form>
            <hr />
            <div>
              <h1>Appointments</h1>
              <button type="button" onClick={this.onToggleStarredList}>
                Starred
              </button>
            </div>
            <ul>
              {filteredList.map(eachAppointment => (
                <AppointmentItem
                  appointmentsDetails={eachAppointment}
                  onToggleStarred={this.onToggleStarred}
                  key={eachAppointment.id}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}
export default Appointments
