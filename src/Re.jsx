import  { Component } from 'react';
import './App.css';

import ProfileDetails from './ProfileDetails';
import UserActions from './UserActions';

class Re extends Component {
  constructor(props) {
    super(props);
    
    this.state = {
      isOnline: false,
      isDarkMode: false,  
      likes: 0
    };

    this.person = {
      name: "MinhDQZ",
      age: 21,
      major: "NodeJS",
      hobbies: ["reading", "swimming", "coding"],
    };
  }

  // Các hàm xử lý logic
  toggleOnline = () => {
    this.setState(prevState => ({ isOnline: !prevState.isOnline }));
  };

  toggleDarkMode = () => {
    this.setState(prevState => ({ isDarkMode: !prevState.isDarkMode }));
  };

  incrementLikes = () => {
    this.setState(prevState => ({ likes: prevState.likes + 1 }));
  };

  render() {
    const { isOnline, isDarkMode, likes } = this.state;

    return (
      <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
        <div className="container">
          
          <ProfileDetails 
            person={this.person} 
            isOnline={isOnline} 
          />
          
          <UserActions 
            isOnline={isOnline}
            isDarkMode={isDarkMode}
            likes={likes}
            onToggleOnline={this.toggleOnline}
            onToggleDarkMode={this.toggleDarkMode}
            onIncrementLikes={this.incrementLikes}
          />

        </div> 
      </div>
    );
  }
} 

export default Re;