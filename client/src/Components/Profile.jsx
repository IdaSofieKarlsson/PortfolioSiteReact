import profileImg from '../assets/Bild2.png';
import '../Styles/Profile.css';

function Profile(props) {

    /*
    let catchphrase = "JUNIOR WEB DEVELOPER · FRONTEND / BACKEND / FULLSTACK";
    let title = "Ida-Sofie Karlsson";
    let description = "I build web applications with React, TypeScript and Node.js, backed by years of keeping CEOs, boards and projects organised.";
    let likeReact = false;
    */

  return (
    <div className="container-profile">
      <span className="profile-catchphrase">{props.catchphrase}</span>
      <h1 className="profile-title">{props.title}</h1>
      <p className="profile-description">{props.description}</p>
      <img  className="profile-image" src={profileImg} alt="Ida-Sofie Karlsson" />
      <p>{props.likeReact ? "I love React!" : "I hate React."}</p>
    </div>
  );
}

export default Profile;