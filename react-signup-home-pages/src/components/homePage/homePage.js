import { useNavigate } from "react-router-dom";
export default function HomePage () {
    const navigate = useNavigate();
    return (
        <div>
            <h1>Welcome to HomePage</h1>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>

    );
}