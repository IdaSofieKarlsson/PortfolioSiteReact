import Profile from '../Components/Profile';

function Home() {
  return (
    <div>
      <h1>Welcome to my portfolio site!</h1>
      <Profile 
        catchphrase="JUNIOR WEB DEVELOPER · FRONTEND / BACKEND / FULLSTACK"
        title="Ida-Sofie Karlsson"
        description="I build web applications with React, TypeScript and Node.js, backed by years of keeping CEOs, boards and projects organised."
        likeReact={true}
      />
    </div>
  );
}

export default Home;