import RegisterForm from "./components/RegisterForm";
import "./Styles.css";
function App() {
  return (
    <div className="wrapper">

      <div className="form-card">

        <h1>Register Form</h1>

        <p>
          Complete the form below to register.
        </p>

        <RegisterForm />

      </div>

    </div>
  );
}

export default App;
