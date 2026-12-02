import Profile from '../Components/Profile';

// The start page. All the content is in the Profile component (the hero),
// we only decide which texts it should show.
function Home() {
  return (
    <Profile
      catchphrase="JUNIOR WEB DEVELOPER · FRONTEND / BACKEND / FULLSTACK"
      title="Ida-Sofie Karlsson"
      description="I build web applications with React, TypeScript and Node.js, backed by years of keeping CEOs, boards and projects organised."
    />
  );
}

export default Home;
