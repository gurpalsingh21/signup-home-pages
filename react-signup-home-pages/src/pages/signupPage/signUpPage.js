import { Link } from 'react-router-dom';
import Sign_Up_Label from '/Users/gurpal.singh/DEVELOPMENT_PRACTICE_PROJECTS_SUNRISE/signup-home-pages/react-signup-home-pages/src/components/signUpLabelComponent/signUpLabel.js';
// import Label_SignUp from './react-signup-home-pages/src/components/signUpLabelComponent/signUpLabel.js';
// import SignUpPage from './pages/signup/signUpPage';
import { useNavigate } from 'react-router-dom';


function SignUpPage() {
    const navigate = useNavigate();
    return (

    <div className="page-clean-container">
        <div className="container center-div w-full">
            <div className="first-child-container">
                <div className="signup-page-class w-full">
                    <div className="page-name-div"> 
                        <span>Nexus Studio</span>
                    </div>
                    <h1 className="font-black-color heading-margin">Create your account</h1>
                    <p className="paragragh-margin">It only takes a minute.</p>
                    <div>
                        {/* <label>Full name</label> */}
                        {/* < */}
                        <Sign_Up_Label labelText = {'Full name'}></Sign_Up_Label>
                        <input className="w-full min-h-[44px]" type="text" placeholder="Jane Doe"/>
                        <label>Email address</label>
                        <input className="w-full min-h-[44px]" type="email" placeholder="jane@example.com"/>
                        <label>Password</label>
                        <input className="w-full min-h-[44px]" type="password" placeholder="********" />
                        <div className="signup-button-div-class min-h-[44px]">
                            <button onClick={() => navigate("/homepage")} type="submit">Sign up</button>
                        </div>
                    </div>
                    <div>
                        {/* <p> Already have an account? <Link to="/loginpage"><a>Log in</a></Link></p> */}
                        <p> Already have an account? <Link to="/loginpage">Log in</Link></p> {/* We can use <Link> directly in place of <a> anchor tag here*/}
                    </div>
                    <div className="bank-grade-sso-class">
                        <div><span>Bank-grade 256-bit encryption</span></div>
                        <div><span>SSO Ready</span></div>
                    </div>
                </div>
                {/* <!-- <div className="center-div">Item 1</div>
            <div className="center-div">Item 2</div> --> */}
            </div>
        </div>
    </div>

    )
}
export default SignUpPage;