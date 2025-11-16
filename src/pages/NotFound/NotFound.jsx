import errorImage from "../../assets/images/error.png";

function NotFound() {
    return (
        <div className="workspace">
            <div
                style={{width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}
                className='dashboard__element'>
                <img src={errorImage} alt="errorImage" style={{width: '100%', height: '100%', objectFit: 'contain'}}/>
            </div>
        </div>
    );
}

export default NotFound;