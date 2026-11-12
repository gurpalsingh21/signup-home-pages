import logo from './logo.svg';
import './App.css';
import './pages/signupPage/signUpPage';
import SignUpPage from './pages/signupPage/signUpPage';
import './styles/index.css';
import HomePage from './components/homePage/homePage';
import LogInPage from './pages/loginPage/loginPage';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';

function App() {
  return (
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
    <div>
      {/* <SignUpPage /> */}
      {/* <header> */}
        <div>
          <Routes>
            <Route path="/" element={<SignUpPage />}></Route>
            <Route path="/homepage" element={<HomePage />}></Route>
            <Route path="/loginpage" element={<LogInPage/>}></Route>
          </Routes>
        </div>
      {/* </header> */}

    </div>
  );
}

export default App;
