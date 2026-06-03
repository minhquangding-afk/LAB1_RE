import  { Component } from 'react';
import heroImg from './assets/hero.png'; 

class ProfileDetails extends Component {
  render() {
    const { person, isOnline } = this.props;

    return (
      <div className="profile-details">
        <h2>My Profile</h2>
        <img src={heroImg} alt="Profile" className="avatar" />
        <p><strong>Name:</strong> {person.name}</p>
        <p><strong>Age:</strong> {person.age}</p>
        <p><strong>Major:</strong> {person.major}</p>

        <div className="hobbies-section">
          <strong>Hobbies:</strong>
          <ul className="hobby-list">
            {person.hobbies.map((hobby, index) => (
              <li key={index}>{hobby}</li>
            ))}
          </ul>
        </div>

        <p className="status-text" style={{ marginTop: '20px' }}>
          Status: <span className={isOnline ? 'text-green' : 'text-red'}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </p>
      </div>
    );
  }
}

export default ProfileDetails;