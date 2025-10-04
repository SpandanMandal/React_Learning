import profilepic from "./assets/kratos.jpg"
function Card(){
    return(

    <div className="card">
        <div className="card-image">
            <img src={profilepic} alt="profile img"/>
        </div>
        <h2 className="card-title">Spandan Mandal</h2>
        <p className="card-text">I am a Student</p>
    </div>
    );
}

export default Card