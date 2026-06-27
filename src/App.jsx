import SignupForm from "./components/SignupForm";
import "./index.css";

function App() {
  const handleSignup = (data) => {
    console.log(data);
  };

  return (
    <div className="container">
      <h1>Signup Form</h1>
      <SignupForm onSignup={handleSignup} />
    </div>
  );
}

export default App;