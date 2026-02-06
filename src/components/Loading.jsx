import './Loading.css';

const Loading = () => {
    return (
        <div className="loading-screen">
            <div className="loading-content">
                <div className="loading-spinner"></div>
                <h2 className="loading-text">Loading...</h2>
            </div>
        </div>
    );
};

export default Loading;
